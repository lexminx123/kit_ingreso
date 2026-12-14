'use strict';

const { contrato } = require('../contrato.js');

module.exports = {
  id: '02c_contrato_auxiliar_veterinario',
  dir: '02_CONTRATOS',
  filename: 'Contrato_Auxiliar_Veterinario',
  blocks: ({ trabajador } = {}) => contrato('auxiliar_veterinario', false, trabajador),
};
