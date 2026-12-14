'use strict';

const fs = require('node:fs');
const path = require('node:path');
const fontkit = require('@pdf-lib/fontkit');
const { StandardFonts, rgb } = require('pdf-lib');
const { PdfLayout, A4 } = require('../../tools/layout-pdf.js');

const TEAL = rgb(15 / 255, 118 / 255, 110 / 255);
const SLATE = rgb(85 / 255, 101 / 255, 117 / 255);
const INK = rgb(17 / 255, 24 / 255, 39 / 255);
const BORDER = rgb(203 / 255, 213 / 255, 225 / 255);
const TINT = rgb(226 / 255, 232 / 255, 240 / 255);
const STRIPE = rgb(243 / 255, 244 / 255, 246 / 255);
const WHITE = rgb(1, 1, 1);

class AlikaPdfLayout extends PdfLayout {
  constructor(doc, options) {
    super(doc, options);
    this.numeroClausula = 0;
    this.tipoContrato = /^02[a-c]_contrato/.test(options.id);
    this.fichaIngreso = options.id === 'solicitud_de_empleo';
    this.tituloCorto = options.titulo;
    this.usoMedico = options.id === '05_examen';
    this.colorTabla = { cabecera: TEAL, textoCabecera: WHITE, alterna: STRIPE, rejilla: BORDER };
  }

  async iniciar() {
    const fonts = process.env.WINDIR && path.join(process.env.WINDIR, 'Fonts');
    const familia = ['calibri.ttf', 'calibrib.ttf', 'calibrii.ttf'];
    if (!fonts || !familia.every((archivo) => fs.existsSync(path.join(fonts, archivo)))) {
      await super.iniciar();
      return;
    }

    this.doc.registerFontkit(fontkit);
    [this.fuente, this.fuenteNegrita, this.fuenteCursiva] = await Promise.all(
      familia.map((archivo) => this.doc.embedFont(fs.readFileSync(path.join(fonts, archivo)), { subset: true })),
    );
    this.fuenteFormulario = await this.doc.embedFont(StandardFonts.Helvetica);
    this.nuevaPagina();
  }

  _encabezadoPie() {
    const primera = this.numPagina === 1;
    const x = this.margen;
    const right = A4.width - x;
    const write = (text, y, size, font, color, alignRight = false) => {
      this.page.drawText(text, {
        x: alignRight ? right - font.widthOfTextAtSize(text, size) : x,
        y, size, font, color,
      });
    };

    write('ALIKA PETS', primera ? 772 : 803, primera ? 22 : 12, this.fuenteNegrita, TEAL);
    write('Grupo Caval 1003, C.A.  ·  RIF J501662533', primera ? 750 : 804, 9, this.fuente, SLATE, !primera);
    if (primera) {
      write('Av. Francisco de Miranda, Local N.º 1,', 736, 8.5, this.fuente, SLATE);
      write('Los Teques, Miranda  ·  Zona Postal 1201', 725, 8.5, this.fuente, SLATE);
      write(this.tituloCorto, 775, 10, this.fuenteNegrita, TEAL, true);
      write(this.usoMedico ? 'Uso médico reservado' : 'Expediente de ingreso  ·  RR. HH.', 761, 8.5, this.fuenteCursiva, SLATE, true);
    }
    this.linea(primera ? 712 : 796, { color: TEAL, thickness: 1 });
    this.y = primera ? 710 : 785;
    const footer = `ALIKA PETS  ·  Grupo Caval 1003, C.A.  ·  RIF J501662533  ·  Página ${this.numPagina}`;
    const ancho = this.fuente.widthOfTextAtSize(footer, 8);
    this.page.drawText(footer, { x: (A4.width - ancho) / 2, y: 27, font: this.fuente, size: 8, color: SLATE });
  }

  titulo(text) {
    this.y -= 5;
    const title = this.texto(text, {
      fuente: this.fuenteNegrita, tamano: this.fichaIngreso ? 13 : 15,
      align: 'center', interlinea: 18, color: TEAL,
    });
    this.linea(null, { color: TEAL, thickness: 0.8 });
    this.y -= 5;
    return title;
  }

  capitulo(text) {
    this.asegurar(64);
    this.y -= 5;
    if (this.tipoContrato) {
      this.texto(`CLÁUSULA ${++this.numeroClausula}.  ${text.replace(/^[^.]+\.\s*/, '')}`, {
        fuente: this.fuenteNegrita, tamano: 11.5, interlinea: 14, color: TEAL,
      });
      this.linea(this.y - 1, { color: BORDER });
      this.y -= 4;
    } else {
      this.texto(text.toUpperCase(), { fuente: this.fuenteNegrita, tamano: 11, interlinea: 13.5, color: TEAL });
    }
  }

  h3(text) {
    this.asegurar(30);
    this.y -= 4;
    this.texto(text, { fuente: this.fuenteNegrita, tamano: 10.5, interlinea: 13.5, color: TEAL });
  }

  parrafo(text) {
    const content = this.texto(text, { tamano: 10.5, interlinea: 13.5, color: INK });
    this.y -= 4;
    return content;
  }

  bloqueFirmas(firmantes) {
    for (const firma of firmantes || []) {
      this.asegurar(170);
      super.bloqueFirmas([firma]);
      this.campo('Firma', undefined, { rellenable: false });
    }
  }

  cuadriculaCampos(campos) {
    const half = this.anchoUtil / 2;
    const anchoEtiqueta = 100;
    for (let i = 0; i < campos.length; i += 2) {
      const fila = campos.slice(i, i + 2);
      const etiquetas = fila.map((campo) => this.envolver(campo.label, this.fuenteNegrita, 8.5, anchoEtiqueta - 12));
      const altura = Math.max(17, 11 * Math.max(...etiquetas.map((lineas) => lineas.length)) + 6);
      this.asegurar(altura);
      const y = this.y - altura;
      fila.forEach((campo, columna) => {
        const x = this.margen + columna * half;
        const ancho = fila.length === 1 ? this.anchoUtil : half;
        this.page.drawRectangle({
          x, y, width: ancho, height: altura, color: i % 4 === 0 ? STRIPE : WHITE,
          borderColor: BORDER, borderWidth: 0.5,
        });
        this.page.drawRectangle({ x, y, width: anchoEtiqueta, height: altura, color: TINT,
          borderColor: BORDER, borderWidth: 0.5 });
        etiquetas[columna].forEach((linea, j) => this.page.drawText(linea, {
          x: x + 5, y: this.y - 11 - j * 11, size: 8.5, font: this.fuenteNegrita, color: TEAL,
        }));
        this.campos.push({ page: this.page, x: x + anchoEtiqueta + 3, y: y + 2,
          width: ancho - anchoEtiqueta - 6, height: altura - 4, label: campo.label, value: campo.value });
      });
      this.y = y;
    }
    this.y -= 4;
  }
}

module.exports = { AlikaPdfLayout };
