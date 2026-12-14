'use strict';

// Recibo de Pago por período.
//
// Deja constancia de los conceptos salariales y no salariales pagados al
// trabajador(ra) en el período, con su carácter y los montos correspondientes.
// Cita por clave la definición de salario, el beneficio de alimentación y la
// garantía de prestaciones sociales.

const b = require('../../../tools/blocks.js');
const clienteBase = require('../cliente.json');

/** Combina el cliente recibido con el cliente.json del kit (por si llega vacío). */
function contexto(cliente) {
  if (cliente && cliente.empresa) return cliente;
  return clienteBase;
}

module.exports = {
  id: 'recibo_de_pago',
  dir: '04_PRESTACIONES',
  filename: 'Recibo_de_Pago',
  empresa: clienteBase.empresa,
  blocks(cliente) {
    const c = contexto(cliente);
    const empresa = c.empresa || 'LA EMPRESA';
    const rif = c.rif || '[COMPLETAR: RIF]';
    const representante = c.representante || {};

    const trabajador = cliente?.trabajador;
    const destajo = trabajador?.modalidad?.endsWith('_destajo');

    return [
      b.title('RECIBO DE PAGO'),
      b.subtitle(`${empresa} — RIF ${rif}`),

      b.p(
        'Se deja constancia del pago efectuado al trabajador(ra) en el período indicado, ' +
          'discriminando los conceptos salariales y no salariales que lo integran y su ' +
          'carácter conforme a la ley.',
      ),
      b.legalRef('lottt_104_salario'),

      b.chapter('1. Datos del trabajador'),
      b.field('Nombre y Apellido'),
      b.field('Cédula de Identidad'),
      b.field('Cargo'),
      b.field('Área / Departamento'),
      b.field('Fecha de ingreso'),

      b.chapter('2. Datos del período'),
      b.kvTable([
        { label: 'Período pagado', value: '' },
        { label: 'Periodicidad del pago', value: '' },
        { label: 'Fecha de pago', value: '' },
        { label: 'Forma de pago', value: '' },
        { label: 'N° de recibo', value: '' },
      ]),

      b.chapter('3. Conceptos pagados'),
      b.p(
        'Se indican los conceptos con su carácter (salarial o no salarial) y el monto ' +
          'correspondiente. Los beneficios sociales de carácter no remunerativo no forman ' +
          'parte del salario, conforme a la ley.',
      ),
      ...(!trabajador || destajo ? [
        b.field('Servicios terminados y registrados en el período'),
        b.field('Cantidad de servicios liquidados'),
        b.field('Tarifa por servicio', { value: trabajador?.tarifa }),
        b.field('Importe salarial por servicios terminados'),
        b.field('Ajuste o complemento salarial, si corresponde'),
      ] : []),
      ...(!trabajador || !destajo || trabajador.destajoComplementario ? [b.field('Sueldo base pagado'), b.field('Bonificación o complemento salarial pagado')] : []),
      b.field('Recargos por domingos y otros feriados, cuando correspondan'),
      b.field('Otros conceptos pagados y su carácter'),
      b.field('Total salarial'),
      b.field('Total no salarial'),
      b.field('Total pagado'),

      b.chapter('4. Beneficio de alimentación'),
      b.p(
        'El beneficio de alimentación se otorga conforme a la ley que regula la materia, en ' +
          'la modalidad y el monto vigentes, y se identifica de forma separada en este recibo.',
      ),
      b.field('Modalidad del beneficio de alimentación'),
      b.field('Monto del período'),

      b.chapter('5. Prestaciones sociales'),
      b.p(
        'El depósito o acreditación de la garantía de prestaciones sociales se efectúa ' +
          'conforme al régimen legal. Este recibo no extingue ni sustituye el derecho del ' +
          'trabajador(ra) sobre sus prestaciones sociales.',
      ),
      b.legalRef('lottt_142_garantia'),

      b.chapter('6. Observaciones'),
      b.field('Observaciones'),

      b.chapter('7. Constancia y firma'),
      b.p(
        'Recibí conforme el monto indicado en el presente recibo de pago, correspondiente al ' +
          'período señalado.',
      ),
      b.signatureBlock([
        { rol: 'EL/LA TRABAJADOR(A)', nombre: '', cargo: '', ci: '', fecha: '' },
        {
          rol: 'LA EMPRESA',
          nombre: representante.nombre || '',
          cargo: representante.cargo || '',
          ci: representante.ci || '',
          fecha: '',
        },
      ]),
      b.note(
        'Recibo de pago. Requiere revisión por abogado laboralista antes de su uso formal. ' +
          'Se entrega una copia al trabajador(ra) y otra se conserva en el expediente.',
      ),
    ];
  },
};
