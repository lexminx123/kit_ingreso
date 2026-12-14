'use strict';

const cliente = require('../cliente.json');
const { cargoPorId, descripcionFunciones } = require('../../../tools/funciones-base.js');

const contenido = { proposito: "Apoyar al personal médico veterinario en el cuidado y atención de pacientes bajo su supervisión." };

module.exports = {
  id: 'alika_funciones_auxiliar_veterinario',
  dir: '03_DESCRIPCION_DE_CARGOS',
  filename: 'Descripcion_Funciones_Auxiliar_Veterinario',
  empresa: cliente.empresa,
  blocks: () => descripcionFunciones(cargoPorId(cliente.cargos, 'auxiliar_veterinario'), contenido, { empresa: cliente.empresa, cliente }),
};
