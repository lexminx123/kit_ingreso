'use strict';

const { buildNotificacion } = require('../../../tools/riesgos-base.js');
const cliente = require('../cliente.json');

const perfil = {
  "titulo": "Mantenimiento",
  "cargo": "Mantenimiento",
  "riesgos": [
    {
      "riesgo": "Resbalones por pisos húmedos",
      "p": 2,
      "c": 2,
      "medidas": "Señalizar y delimitar el área de trabajo. Usar calzado antideslizante."
    },
    {
      "riesgo": "Exposición a productos de limpieza",
      "p": 2,
      "c": 2,
      "medidas": "Seguir la etiqueta y la ficha de seguridad. Utilizar los guantes y la protección indicada."
    },
    {
      "riesgo": "Sobreesfuerzo y contacto con equipos defectuosos",
      "p": 2,
      "c": 2,
      "medidas": "Solicitar ayuda para mover cargas. Retirar de uso y reportar herramientas defectuosas."
    },
    {
      "riesgo": "Contacto accidental con residuos del área clínica",
      "p": 1,
      "c": 3,
      "medidas": "Respetar la segregación de residuos y avisar al responsable del área ante un recipiente abierto o derrame."
    }
  ],
  "epp": [
    "Guantes adecuados al producto",
    "Calzado antideslizante",
    "Protección ocular según la tarea"
  ],
  "actividad": "ALIKA PETS",
  "validacion": "Matriz preliminar. El responsable de seguridad y salud debe validar la exposición, la valoración y el equipo de protección en el centro de trabajo."
};

module.exports = {
  id: 'alika_riesgos_mantenimiento',
  dir: '05_SEGURIDAD_LABORAL',
  filename: 'Notificacion_Riesgos_Mantenimiento',
  empresa: cliente.empresa,
  blocks: () => buildNotificacion(cliente, 'mantenimiento', perfil),
};
