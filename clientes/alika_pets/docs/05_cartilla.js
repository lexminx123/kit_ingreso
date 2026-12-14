'use strict';

const b = require('../../../tools/blocks.js');
const cliente = require('../cliente.json');

module.exports = {
  id: 'alika_cartilla_bioseguridad',
  dir: '05_SEGURIDAD_LABORAL',
  filename: 'Cartilla_Bioseguridad_Clinica_Veterinaria',
  empresa: cliente.empresa,
  blocks: () => [
    b.title('CARTILLA DE BIOSEGURIDAD EN EL TRABAJO'),
    b.subtitle(cliente.empresa + ' · ' + cliente.marca),
    b.note('Material de inducción sujeto a revisión por el responsable de seguridad y salud y a los protocolos del establecimiento.'),
    b.chapter('Prevención en las áreas de trabajo'),
    b.bullet('Cumplir las indicaciones de acceso y supervisión del área clínica.'),
    b.bullet('Realizar higiene de manos y usar el equipo de protección asignado a la tarea.'),
    b.bullet('Respetar la señalización y la segregación de residuos. Reportar recipientes dañados o derrames al responsable del turno.'),
    b.bullet('Informar enseguida las mordeduras, arañazos, pinchazos y salpicaduras. Seguir el procedimiento de atención del establecimiento.'),
    b.legalRef('lopcymat_56_notif_riesgos'),
    b.field('Nombre y Apellido'),
    b.field('Cédula de Identidad'),
    b.field('Cargo'),
    b.field('Responsable de la inducción'),
    b.field('Fecha real de la inducción'),
    b.signatureBlock([{ rol: 'TRABAJADOR(A)' }, { rol: 'RESPONSABLE DE LA INDUCCIÓN' }]),
  ],
};
