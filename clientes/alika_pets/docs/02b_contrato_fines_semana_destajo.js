'use strict';

const { contrato } = require('../contrato.js');

module.exports = {
  id: '02b_contrato_fines_semana_destajo',
  dir: '02_CONTRATOS',
  filename: 'Contrato_Auxiliar_Veterinario_Destajo',
  blocks: ({ trabajador } = {}) => contrato('auxiliar_veterinario', true, trabajador),
};
