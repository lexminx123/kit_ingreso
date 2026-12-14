'use strict';

const { buildNotificacion } = require('../../../tools/riesgos-base.js');
const cliente = require('../cliente.json');

const perfil = {
  "titulo": "Clínica veterinaria",
  "cargo": "Auxiliar veterinario",
  "riesgos": [
    {
      "riesgo": "Mordeduras y arañazos de animales",
      "p": 2,
      "c": 3,
      "medidas": "Asistir en el manejo de animales bajo supervisión y reportar inmediatamente cualquier lesión."
    },
    {
      "riesgo": "Cortes o pinchazos accidentales",
      "p": 2,
      "c": 3,
      "medidas": "Respetar la segregación de cortopunzantes y reportar las exposiciones al responsable del turno."
    },
    {
      "riesgo": "Salpicaduras y contacto con material potencialmente contaminado",
      "p": 2,
      "c": 3,
      "medidas": "Usar barreras de protección según la tarea, respetar la higiene de manos y reportar exposiciones."
    },
    {
      "riesgo": "Carga manual y posturas forzadas",
      "p": 2,
      "c": 2,
      "medidas": "Pedir apoyo para la movilización de animales o equipos y adecuar la altura de trabajo."
    }
  ],
  "epp": [
    "Guantes según la tarea",
    "Protección ocular o facial según riesgo",
    "Ropa de trabajo y calzado antideslizante"
  ],
  "actividad": "ALIKA PETS",
  "validacion": "Matriz preliminar. El responsable de seguridad y salud debe validar la exposición, la valoración y el equipo de protección en el centro de trabajo."
};

module.exports = {
  id: 'alika_riesgos_auxiliar_veterinario',
  dir: '05_SEGURIDAD_LABORAL',
  filename: 'Notificacion_Riesgos_Auxiliar_Veterinario',
  empresa: cliente.empresa,
  blocks: () => buildNotificacion(cliente, 'auxiliar_veterinario', perfil),
};
