# Deutsch · Atelier

[![build](https://github.com/ponyhyarklaum/deutsch-sprach-atelier_/actions/workflows/build.yml/badge.svg)](https://github.com/ponyhyarklaum/deutsch-sprach-atelier_/actions/workflows/build.yml)
[![Licencia: todos los derechos reservados](https://img.shields.io/badge/licencia-todos%20los%20derechos%20reservados-lightgrey)](LICENSE)

> **Descargar:** la página (`deutsch-atelier.html`) y el paquete SCORM 1.2 (`deutsch-atelier-scorm12.zip`) están en
> [Releases](https://github.com/ponyhyarklaum/deutsch-sprach-atelier_/releases) o, tras cada cambio, en
> [Actions](https://github.com/ponyhyarklaum/deutsch-sprach-atelier_/actions) → última ejecución → *Artifacts*.

Aula interactiva y gratuita de **alemán, inglés, francés y español** (A1 – C2).

- **Portada** — se elige lengua, nivel y una de cuatro puertas: *Leer*, *Practicar*, *Gramática* o *Escribir*. En las
  esquinas están la **Biblioteca**, la **Cultura**, la **Lingüística** y los **Ajustes**.
- **Biblioteca** — 50 clásicos de dominio público adaptados por nivel (14 en alemán y 12 en cada una de las otras
  lenguas), con ilustración propia, narración sincronizada, glosario, actividades y cuadernillo PDF. Incluye la edición
  larga de *Alice im Wunderland* (12 capítulos, grabados de Tenniel) y una **matriz** que cruza cada obra con su unidad
  de gramática y con los capítulos equivalentes de *Grammatik aktiv* u otra obra de consulta.
- **Actividades** — doce dinámicas en las cuatro lenguas y los seis niveles: concurso contrarreloj (solo o por equipos),
  parejas, memoria, sinónimos y antónimos, completar textos, cazapalabras, ordenar frases, ordenar sucesos, cazar el
  error, dictado, letras sueltas y clasificar; más escritura libre con corrector.
- **Todo el contenido** — el aula completa, con barra lateral:

- **Práctica** — para comunicarse, leer, escribir y entender: itinerario por niveles con horas y requisitos,
  unidades de gramática con cuestionario (59 de alemán, 36 por cada una de las otras lenguas), conjugador,
  **lectura crítica** de obras de dominio público (una por nivel), **traducción sistemática**, recursos y
  noticieros oficiales, **«¿Sabías que…?»** cultural, **libros y consejos**, prueba de nivel y **Mi progreso**.
  El alemán conserva además léxico, relatos con audio, simulacros y las secciones de Austria y Suiza.
- **Lingüística** — para políglotas, lingüistas y filósofos del lenguaje: fonética, fonología, morfología,
  sintaxis, tiempo-aspecto-modo, léxico, semántica, ortografía y dialectología/sociolingüística, en tres niveles de
  progresión, con herramientas (árbol sintáctico, inventario AFI, segmentador, concordancias, léxico
  comparado) y una biblioteca de acceso abierto.

Cada nivel es un **curso** con página de presentación y ficha técnica (requisitos, dedicación, temario,
criterios del examen oficial e hitos de aprobado).

Comunes: gramática contrastiva ES·DE·EN·FR, botón **«El Bombillo»** con estrategias basadas en la ciencia
cognitiva, y un único panel de **Ajustes** (tema, letra, tamaño, interlineado, márgenes, alineación,
idioma de la interfaz y voz) que vale para la portada, la biblioteca y el aula. Cuenta de Google opcional.

Se distribuye de tres formas, todas generadas desde este repositorio:

| Salida | Archivo | Uso |
|---|---|---|
| **Sitio web** | `dist/web/` · `dist/deutsch-atelier-web.zip` | Subir a un alojamiento: incluye narración, PDF y *Alicia* |
| Página autónoma | `dist/deutsch-atelier.html` | Un solo archivo, sin ilustraciones ni grabaciones: lee con la voz del dispositivo e imprime los PDF |
| Paquete SCORM 1.2 | `dist/deutsch-atelier-scorm12.zip` | Subir a Moodle como actividad «Paquete SCORM» |

![Portada](docs/img/portada.png)
![Niveles de la biblioteca](docs/img/niveles.png)
![Estante B1](docs/img/biblioteca.png)
![Curso](docs/img/inicio-claro.png)

## Estructura

```
deutsch-atelier/
├── index.html              Punto de entrada de desarrollo (enlaza css/, data/, js/, modules/)
├── css/
│   ├── fonts.css           @font-face de las tipografías locales
│   ├── temas.css           Paleta única: Papel, Blanco, Sepia, Verde y Noche (todos los colores salen de aquí)
│   ├── base.css            Componentes y vistas
│   ├── theme.css           Tipografía y secciones Österreich / Schweiz
│   ├── lectura.css         Letra, interlineado, márgenes y alineación elegidos en Ajustes
│   ├── curso.css           Páginas de curso
│   ├── aula.css            Barra lateral, barra superior, tarjetas y botones del aula
│   ├── foco.css            Portada, biblioteca, actividades, ajustes y cuadernillo impreso
│   └── idiomas.css         Interruptor de lengua, conjugador, contrastiva, pie de recursos, aviso de cookies
├── data/                   Contenido puro, sin lógica (se carga antes que js/app.js)
│   ├── verbos.js           Repertorio verbal
│   ├── irregulares.js      170 verbos irregulares (Stammformen)
│   ├── lexico.js           Léxico, ejemplos y vocabulario nuclear
│   ├── gramatica.js        59 unidades de gramática y cuestionarios
│   ├── relatos.js          Geschichten por nivel
│   ├── sintaxis.js         Satzbau
│   ├── examenes.js         Simulacros
│   ├── curriculo.js        Itinerario por nivel
│   ├── en.js               Inglés: 36 unidades, recursos oficiales, horas por nivel
│   ├── fr.js               Francés: 36 unidades, recursos oficiales, horas por nivel
│   ├── es.js               Español (ELE): 36 unidades, recursos oficiales, horas por nivel
│   ├── tiempos.js          Horas y requisitos de cada unidad de alemán; horas por nivel (Goethe)
│   ├── contraste.js        Fichas contrastivas ES·DE·EN·FR y falsos amigos
│   ├── lecturas.js         Lectura crítica (24 textos de dominio público) y traducción sistemática
│   ├── linguistica.js      Sección lingüística: 8 ámbitos × 4 lenguas, biblioteca abierta, léxico comparado
│   ├── paises.js           Vocabulario y rasgos de cada país («¿Sabías que…?»)
│   ├── banco.js            Banco léxico alineado ES·DE·EN·FR, sinónimos y antónimos por nivel
│   ├── cuentos/            de.js · en.js · fr.js · es.js (49 cuentos), tiempos.js y sonidos.js (índices de audio)
│   ├── ilustraciones.js    Créditos, color y texto alternativo de cada recorte
│   ├── lingcurso.js        Plan de estudios lingüístico: 8 cursos × 3 módulos
│   └── cultura.js          «¿Sabías que…?», países, variedades, noticieros; libros y consejos
├── js/
│   ├── texto.js            División en frases, glosas y utilidades (también las usa tools/narrar.py)
│   ├── iconos.js           Familia única de iconos, al estilo de los grabados
│   ├── ui.js               Textos de las páginas nuevas en cuatro lenguas
│   ├── voz.js              Audio: grabaciones primero; si no, la mejor voz del dispositivo
│   ├── app.js              Núcleo: navegación, vistas y prácticas
│   ├── performance.js      Optimizaciones (cálculo de palabras parecidas, desplazamiento)
│   └── scorm.js            Puente SCORM 1.2 con el LMS
├── modules/
│   ├── portada.js          Portada, esquinas y página de actividades
│   ├── biblioteca.js       Niveles, estante, matriz, lector y cuadernillo PDF
│   ├── juegos.js           Motor de las doce actividades
│   ├── corrector.js        Corrección con LanguageTool, solo a petición
│   ├── rutas.js            Direcciones propias y botones Atrás / Adelante del navegador
│   ├── oesterreich.js      Sección Österreich (datos + vista)
│   ├── schweiz.js          Sección Schweiz (datos + vista)
│   ├── bibliografia.js     Grammatikbücher: bibliografía, capítulos equivalentes y «Para profundizar»
│   ├── stammformen.js      Tabla de verbos irregulares (Werkzeuge)
│   ├── legal.js            Pie de página: aviso legal, derechos de autor, privacidad y cookies
│   ├── cuenta.js           Progreso local, exportar / importar y cuenta de Google (Firebase, opcional)
│   ├── conjugador.js       Conjugador DE / EN / FR / ES (motores propios) con entrenamiento
│   ├── curso.js            Catálogo de cursos y ficha técnica de cada nivel (4 lenguas)
│   ├── practica.js         Lectura crítica, traducción, cultura, libros y consejos, Mi progreso
│   ├── linguistica.js      Enfoque analítico: ámbitos, herramientas y biblioteca abierta
│   ├── idiomas.js          Interruptores de lengua y de enfoque, vistas EN/FR/ES, contrastiva, tiempos, pie de recursos
│   ├── anuncios.js         Google AdSense con consentimiento previo (solo web; excluido del SCORM)
│   ├── ajustes.js          Panel único de Ajustes: tema, lectura, idioma y voz
│   ├── interfaz.js         Traducción de la interfaz (ES · DE · EN · FR)
│   └── bombillo.js         «El Bombillo»: ayuda rápida con estrategias basadas en la investigación
├── media/
│   ├── fonts/              Inter, Tinos, UnifrakturMaguntia, IM Fell, Cormorant, Ibarra (OFL)
│   └── images/             Sello, favicon
├── biblioteca/
│   ├── alice/              Alice im Wunderland (A2), con imágenes en archivos aparte
│   ├── audio/              Narración de los cuentos y banco de palabras (MP3)
│   ├── recortes/           56 collages de grabados de dominio público (WebP)
│   └── pdf/                Cuadernillos (texto, glosario, ejercicios y soluciones)
├── scorm/
│   └── imsmanifest.xml     Manifiesto SCORM 1.2
├── tools/
│   ├── build.py            Compila dist/ (sitio web, HTML único y SCORM)
│   ├── validar.js          Comprueba la coherencia de todos los contenidos
│   ├── probar.js           Prueba de extremo a extremo (Playwright)
│   ├── narrar.py           Graba los cuentos con voces neuronales libres
│   ├── narrar_banco.py     Graba el banco de palabras
│   ├── recortes.py         Descarga los grabados y compone los recortes
│   ├── pdf.js              Genera los cuadernillos PDF
│   └── check_links.py      Verifica los enlaces externos
├── ads.txt.example         Plantilla de ads.txt para AdSense
├── docs/                   Documentación técnica y capturas
└── dist/                   Salidas compiladas (no se versiona; ver Releases)
```

## Desarrollo

Requisitos: **Python 3.8+**. Opcional: **Node.js** (para comprobar la sintaxis JS).

```bash
# servir en local (las fuentes no cargan con file:// en algunos navegadores)
python -m http.server 8000
# abrir http://localhost:8000/

# compilar (minifica si encuentra terser: npm install --prefix tools)
python tools/build.py --check

# comprobar contenidos y probar la aplicación (la segunda requiere Playwright y el servidor en marcha)
node tools/validar.js
node tools/probar.js http://localhost:8000/index.html

# comprobar enlaces externos
python tools/check_links.py
```

El orden de carga de los scripts importa y es el de `index.html`: utilidades (`js/texto.js`, `ui.js`, `voz.js`) →
`data/` → `js/app.js` → `modules/` → `modules/rutas.js` → `js/scorm.js`. Todos son scripts clásicos que comparten el ámbito global.

## Navegación
Las flechas **‹ ›** de la barra superior son el único control de retroceso: recuerdan página, nivel, tema o
relato abierto, lengua y posición de desplazamiento. También responden a **Alt + ← / →**, a los botones
laterales del ratón y, en pantallas táctiles, a un deslizamiento desde el borde.

## Cuenta de Google
El progreso se guarda siempre en el navegador. Para sincronizarlo con una cuenta de Google, rellene `FIREBASE`
en `modules/cuenta.js` con la configuración web de un proyecto propio de Firebase (Authentication con proveedor
Google + Cloud Firestore); las instrucciones y las reglas de seguridad están en la cabecera del archivo.

## Publicidad y derechos
Ver [docs/derechos-y-anuncios.md](docs/derechos-y-anuncios.md): qué se puede publicar, cómo activar
Google AdSense con consentimiento y qué falta rellenar antes de hacerlo.

## Moodle

Ver [docs/scorm-moodle.md](docs/scorm-moodle.md). Resumen: *Añadir actividad › Paquete SCORM*,
subir `deutsch-atelier-scorm12.zip`, mostrar en la página actual o en ventana nueva, y usar
«completado» como criterio de finalización (el paquete no envía calificación).

## Documentación

- [docs/biblioteca.md](docs/biblioteca.md) — añadir cuentos, voces, ilustraciones y actividades
- [docs/arquitectura.md](docs/arquitectura.md) — cómo está organizado el código y cómo ampliarlo
- [docs/enlaces.md](docs/enlaces.md) — enlaces externos verificados y su estado
- [docs/contraste.md](docs/contraste.md) — contraste con gramáticas de referencia y cambios derivados
- [docs/scorm-moodle.md](docs/scorm-moodle.md) — publicación en Moodle y seguimiento
- [CHANGELOG.md](CHANGELOG.md)

## Autoría y derechos

© 2026 Juan Fernando Martínez Cristancho. Todos los derechos reservados.

Proyecto personal e independiente, no vinculado a ninguna institución. Su uso para aprender o enseñar es
libre y gratuito; la reproducción, redistribución o adaptación del contenido o del código requiere
autorización del titular. Los textos completos están en el pie de la página (Aviso legal, Derechos de autor,
Privacidad y cookies) y se editan en `modules/legal.js` (objeto `LEGAL`: titular, país, contacto, repositorio).

## Licencia
**Todos los derechos reservados** (véase [`LICENSE`](LICENSE)). El repositorio puede consultarse, pero copiar, modificar, redistribuir o usar comercialmente el código o los
contenidos requiere permiso escrito del autor. Los componentes de terceros (tipografías OFL, icono de Lucide
con licencia ISC, textos de dominio público) conservan su licencia: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
Los recursos externos enlazados (DW, ORF, SRF, Sprachportal, Österreich Institut, fide, grammis, etc.) pertenecen a sus autores.
