'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { descubrirModulos, construir, escribirManifiesto } = require('../../tools/build.js');
const { note, field } = require('../../tools/blocks.js');
const cliente = require('./cliente.json');
const { AlikaPdfLayout } = require('./layout-pdf.js');

const CONTRATOS = {
  mantenimiento_destajo: '02a_contrato_mantenimiento_destajo',
  auxiliar_destajo: '02b_contrato_fines_semana_destajo',
  auxiliar_ordinario: '02c_contrato_auxiliar_veterinario',
};

function personalizar(bloques, persona) {
  const cargo = persona.modalidad === 'mantenimiento_destajo' ? 'Mantenimiento' : 'Auxiliar veterinario';
  const valores = {
    'Nombre y Apellido': persona.nombre,
    'Nombre y apellido': persona.nombre,
    'Nombre del trabajador': persona.nombre,
    'Cédula de Identidad': persona.cedula,
    Nombres: persona.nombres,
    Apellidos: persona.apellidos,
    Cargo: cargo,
    'Cargo a desempeñar': cargo,
    'Cargo al que aspira': cargo,
    'Cargo solicitado': cargo,
    'Fecha de ingreso': persona.inicio,
    'Tipo de contrato': 'Por tiempo indeterminado',
    'Tipo de jornada': persona.dias,
  };
  return bloques.flatMap((bloque) => {
    if (bloque.type === 'field' && !bloque.value && valores[bloque.label]) {
      return [field(bloque.label, { value: valores[bloque.label] })];
    }
    if (bloque.type === 'kvTable') {
      return bloque.rows.map(({ label, value }) => field(label, { value: value || valores[label] }));
    }
    if (bloque.type === 'signatureBlock') {
      return [{ ...bloque, signers: bloque.signers.map((firmante) =>
        /TRABAJADOR/i.test(firmante.rol)
          ? { ...firmante, nombre: persona.nombre, ci: persona.cedula, cargo }
          : firmante,
      ) }];
    }
    return [bloque];
  });
}

function verificarRutaPrivada(carpeta) {
  const ruta = fs.realpathSync(carpeta);
  const git = spawnSync('git', ['-C', ruta, 'rev-parse', '--is-inside-work-tree'], { encoding: 'utf8' });
  if (git.error) throw git.error;
  if (git.stdout.trim() === 'true') {
    throw new Error('Los datos y expedientes personales deben estar fuera de los repositorios Git.');
  }
}

async function generar(entrada, destino) {
  verificarRutaPrivada(path.dirname(fs.realpathSync(entrada)));
  verificarRutaPrivada(path.dirname(destino));
  const texto = fs.readFileSync(entrada, 'utf8');
  let personas;
  try {
    personas = JSON.parse(texto);
  } catch {
    throw new Error('El archivo de datos no contiene JSON válido.');
  }
  if (!Array.isArray(personas) || personas.length === 0) throw new Error('Indique al menos una persona.');
  const slugs = new Set(personas.map(({ slug }) => slug));
  if (slugs.size !== personas.length || personas.some(({ slug, modalidad, nombre, destajoComplementario }) =>
    typeof nombre !== 'string' || !nombre.trim() || typeof slug !== 'string' || !/^[a-z][a-z0-9_]*$/.test(slug) || !Object.hasOwn(CONTRATOS, modalidad)
    || (destajoComplementario && modalidad !== 'auxiliar_destajo'))) {
    throw new Error('Cada persona requiere nombre, identificador distinto y modalidad válida.');
  }
  const modulos = descubrirModulos(path.resolve(__dirname, '..')).filter(({ slug }) => slug === cliente.slug);
  fs.mkdirSync(destino);
  const resultados = [];
  for (const persona of personas) {
    const mantenimiento = persona.modalidad === 'mantenimiento_destajo';
    const cargoId = mantenimiento ? 'mantenimiento' : 'auxiliar_veterinario';
    const destajo = persona.modalidad !== 'auxiliar_ordinario';
    const incluidos = modulos.filter(({ id, dir }) => {
      if (id === 'alika_notificacion_destajo') return destajo;
      if (dir === '02_CONTRATOS') return id === CONTRATOS[persona.modalidad];
      if (id.startsWith('alika_funciones_') || id.startsWith('alika_riesgos_')) return id.endsWith(cargoId);
      return true;
    });
    for (const modulo of incluidos) {
      const titulo = modulo.id.startsWith('02') && modulo.id.includes('contrato')
        ? 'CONTRATO INDIVIDUAL DE TRABAJO'
        : modulo.filename.replaceAll('_', ' ').toUpperCase();
      const definicion = { ...modulo.definicion, empresa: cliente.empresa,
        pdf: { Layout: AlikaPdfLayout, id: modulo.id, titulo }, blocks: () => {
        const bloques = personalizar(modulo.definicion.blocks({ ...cliente, trabajador: persona }), persona);
        if (modulo.dir !== '02_CONTRATOS') {
          bloques.splice(1, 0, note('Borrador. Requiere revisión por abogado laboralista antes de su uso formal.'));
        }
        return bloques;
      } };
      const trabajo = { ...modulo, slug: persona.slug, definicion };
      const resultado = await construir(trabajo, { baseClientes: destino });
      resultados.push({ ...trabajo, ...resultado });
    }
  }
  await escribirManifiesto(destino, resultados);
}

if (require.main === module) {
  const [, , entrada, destino] = process.argv;
  if (!entrada || !destino) {
    console.error('Uso: node clientes/alika_pets/generar-expedientes.js <datos.json> <carpeta-nueva>');
    process.exitCode = 1;
  } else {
    generar(entrada, path.resolve(destino)).catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
  }
}
