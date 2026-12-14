'use strict';

const b = require('../../tools/blocks.js');
const { buildContrato } = require('../../tools/contrato-base.js');
const cliente = require('./cliente.json');

function remuneracion(trabajador, destajo) {
  const pago = [
    b.field('Periodicidad y fecha de pago', { value: trabajador.periodicidad }),
    b.field('Forma y lugar de pago'),
  ];
  const basePrestaciones = [
    b.p('Para el cálculo de prestaciones sociales se integrarán los conceptos salariales y las alícuotas que correspondan conforme a la normativa vigente.'),
    b.legalRef('lottt_122_base_prestaciones'),
  ];
  if (!destajo) {
    return [
      b.field('Salario base pactado', { value: trabajador.salarioBase }),
      b.field('Bonificación ofrecida', { value: trabajador.bonificacion }),
      b.field('Total ofrecido', { value: trabajador.total }),
      b.p('La bonificación se computará como salario cuando remunere los servicios. El beneficio de alimentación se registrará por separado conforme a su régimen legal.'),
      ...pago,
      ...basePrestaciones,
    ];
  }

  return [
    b.field('Unidad de resultado o trabajo terminado', { value: trabajador.unidad }),
    b.field('Tarifa por unidad', { value: trabajador.tarifa }),
    b.field('Criterio de recepción y registro de unidades', { value: trabajador.recepcion }),
    b.field('Garantía o complemento salarial acordado', { value: trabajador.garantia }),
    b.p('Se liquidarán las unidades ejecutadas según el registro del período multiplicadas por su tarifa. La base de cálculo respetará la remuneración por unidad de tiempo de la misma labor.'),
    b.p('La empresa publicará el método de cálculo en un lugar visible y lo comunicará por escrito a la persona trabajadora y al sindicato respectivo.'),
    ...pago,
    b.p('La liquidación de los servicios terminados y el período de pago se reflejarán en el recibo correspondiente.'),
    b.legalRef('lottt_112_formas_salario'),
    b.legalRef('lottt_114_destajo'),
    b.legalRef('lottt_116_informacion_destajo'),
    ...basePrestaciones,
  ];
}

function contrato(idCargo, destajo, trabajador = {}) {
  const cargo = cliente.cargos.find(({ id }) => id === idCargo);
  const bloques = buildContrato(cliente, cargo, {
    trabajador,
    aviso: [b.note('BORRADOR. Requiere revisión por abogado laboralista antes de su uso formal.')],
    lugar: [b.field('Sede de trabajo', { value: trabajador.sede }), b.field('Convenio colectivo aplicable, si corresponde')],
    inicio: [
      b.field('Fecha efectiva de inicio de la relación laboral', { value: trabajador.inicio }),
      b.legalRef('lottt_59_cargo'),
    ],
    jornada: [
      b.field('Días habituales de trabajo', { value: trabajador.dias }),
      b.field('Horario, horas y tipo de jornada'),
      b.field('Pausas y descansos semanales'),
    ],
    remuneracion: remuneracion(trabajador, destajo),
    alimentacion: [
      b.p('La empresa otorgará el beneficio de alimentación en la modalidad y por el monto legalmente aplicables.'),
      b.field('Modalidad y monto del beneficio de alimentación'),
    ],
    confidencialidad: [
      b.p('La persona trabajadora mantendrá bajo reserva los expedientes clínicos, los datos de clientes y trabajadores y la información interna a la que acceda por su cargo. El acceso y uso se limitarán a las funciones asignadas.'),
    ],
    firma: [b.field('Lugar de celebración', { value: 'Los Teques, Estado Miranda' }), b.field('Fecha real de firma')],
  });
  if (destajo) bloques[0] = b.title('CONTRATO INDIVIDUAL DE TRABAJO CON SALARIO A DESTAJO');
  if (trabajador.pendientes) bloques.splice(2, 0, b.note(trabajador.pendientes));
  return bloques;
}

module.exports = { contrato };
