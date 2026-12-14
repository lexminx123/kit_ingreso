'use strict';

const b = require('../../../tools/blocks.js');
const cliente = require('../cliente.json');

module.exports = {
  id: 'alika_notificacion_destajo',
  dir: '02_CONTRATOS',
  filename: 'Notificacion_Metodo_Pago_Destajo',
  empresa: cliente.empresa,
  blocks: ({ trabajador = {} } = {}) => [
    b.title('NOTIFICACIÓN DEL MÉTODO DE PAGO A DESTAJO'),
    b.subtitle(cliente.empresa + ' · ' + cliente.marca),
    b.note('Borrador. Requiere revisión por abogado laboralista antes de notificar al trabajador.'),
    ...(trabajador.destajoComplementario ? [b.note('Usar después de que las partes acuerden por escrito la unidad, la tarifa y el control del componente variable. El salario fijo se liquida por separado.')] : []),
    b.field('Nombre y Apellido'),
    b.field('Cédula de Identidad'),
    b.field('Cargo'),
    b.field('Unidad de resultado o trabajo terminado', { value: trabajador.unidad }),
    b.field('Tarifa por unidad', { value: trabajador.tarifa }),
    b.field('Criterio de recepción y registro de unidades', { value: trabajador.recepcion }),
    b.field('Periodicidad y fecha de pago', { value: trabajador.periodicidad }),
    ...(trabajador.destajoComplementario ? [] : [b.field('Garantía o complemento salarial acordado', { value: trabajador.garantia })]),
    b.p('El importe a destajo se calcula multiplicando las unidades ejecutadas y registradas en el período por la tarifa correspondiente. La base de cálculo respetará el pago por unidad de tiempo para la misma labor.'),
    b.field('Fecha de publicación del método en cartel visible'),
    b.field('Fecha de aviso al sindicato respectivo, si corresponde'),
    b.field('Fecha real de notificación al trabajador'),
    b.legalRef('lottt_114_destajo'),
    b.legalRef('lottt_116_informacion_destajo'),
    b.signatureBlock([{ rol: 'TRABAJADOR(A)' }, { rol: 'LA EMPRESA', nombre: cliente.representante.nombre, cargo: cliente.representante.cargo }]),
  ],
};
