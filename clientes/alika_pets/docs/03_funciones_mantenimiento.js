'use strict';

const cliente = require('../cliente.json');
const { cargoPorId, descripcionFunciones } = require('../../../tools/funciones-base.js');

const contenido = { proposito: "Conservar en condiciones adecuadas las instalaciones y los útiles del establecimiento, conforme a las tareas asignadas." };

module.exports = {
  id: 'alika_funciones_mantenimiento',
  dir: '03_DESCRIPCION_DE_CARGOS',
  filename: 'Descripcion_Funciones_Mantenimiento',
  empresa: cliente.empresa,
  blocks: () => descripcionFunciones(cargoPorId(cliente.cargos, 'mantenimiento'), contenido, { empresa: cliente.empresa, cliente }),
};
