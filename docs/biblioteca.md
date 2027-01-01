# Biblioteca y actividades

## Añadir un cuento
1. Copie un bloque de `data/cuentos/<lengua>.js`. El formato está explicado en la cabecera de `de.js`.
2. Marque las palabras difíciles en el texto: `[Wald|der Wald|bosque]` (forma, lema, glosa) o `[krank|enfermo/a]`.
   De esas marcas salen el glosario, el texto con huecos, el cazapalabras, las parejas y la memoria. Use al menos diez.
3. Añada la ilustración en dos pasos:
   - una receta en `CUENTOS` de `tools/recortes.py` (fondo, disco, jirón y piezas) y `python tools/recortes.py <id>`;
     necesita Pillow, NumPy y SciPy;
   - su entrada en `data/ilustraciones.js`: color, libros de origen y texto alternativo.
   Use solo grabados de dominio público: compruebe la fecha de muerte del ilustrador, no solo la del autor del texto.
4. Ejecute `node tools/validar.js`.
5. Grabe la voz y genere el PDF:
   `python tools/narrar.py --modelos RUTA --id <id>` y `node tools/pdf.js URL <id>`.

Si cambia un texto ya grabado, regenere su audio con `--forzar`: el validador avisa cuando las frases no coinciden.

## Autores
Solo obras en dominio público. En Colombia, la protección dura la vida del autor y 80 años más; en la mayoría de la
Unión Europea, 70. La biblioteca actual aplica el plazo más largo. Una traducción o una edición moderna puede tener
derechos propios: las adaptaciones se redactan desde el argumento, sin copiar versiones recientes.

## Voces
| Lengua | Voz | Motivo |
|---|---|---|
| Alemán | Piper *thorsten-high* | Kokoro no publica una voz alemana oficial |
| Inglés | Kokoro *bf_emma* y *bm_george* | británico, como el resto del material |
| Francés | Kokoro *ff_siwis* | única voz francesa de Kokoro |
| Español | Kokoro *ef_dora* y *em_alex* | pronunciación peninsular o americana (`v:'es-419'`) según la obra |

Cuando no hay grabación, `js/voz.js` usa la mejor voz del dispositivo. El usuario puede cambiarla en Ajustes.

## Actividades
`JUEGOS.monta(tipo, elemento, datos, {l, fin})` dibuja cualquiera de ellas; `JUEGOS.datos(tipo, lengua, nivel)` prepara
una ronda con unidades de gramática, `data/banco.js` y los cuentos. Para añadir una dinámica: escriba la función en `A`,
su icono, su entrada en `LISTA`, sus textos en `js/ui.js` y su caso en `tools/probar.js`.

## Corrector
Usa la API pública de LanguageTool: 20 consultas por minuto y dirección IP, 20 KB por consulta, sin garantías de
disponibilidad y con enlace visible obligatorio. No admite consultas automáticas, por lo que solo se llama al pulsar el
botón. Si el sitio crece, monte un servidor propio (es de código abierto) y cambie `CORRECTOR.url`.
