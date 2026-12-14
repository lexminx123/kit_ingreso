'use strict';

const { contrato } = require('../contrato.js');

module.exports = {
  id: '02a_contrato_mantenimiento_destajo',
  dir: '02_CONTRATOS',
  filename: 'Contrato_Mantenimiento_Destajo',
  blocks: ({ trabajador } = {}) => contrato('mantenimiento', true, trabajador),
};
