/* =====================================================================
   UI · textos de las páginas nuevas (portada, biblioteca, actividades)
   en español, Deutsch, English y Français. UI.t('clave') sigue el idioma
   de la interfaz elegido en el panel «Ajustes».
   ===================================================================== */
(function(){
const T={
 lema:['Lenguas y lecturas, de A1 a C2','Sprachen und Lektüren, von A1 bis C2','Languages and readings, A1 to C2','Langues et lectures, de A1 à C2'],
 qLengua:['¿Qué lengua quiere aprender?','Welche Sprache möchten Sie lernen?','Which language would you like to learn?','Quelle langue souhaitez-vous apprendre ?'],
 gratis:['Gratuito y sin registro','Kostenlos und ohne Anmeldung','Free, no sign-up','Gratuit et sans inscription'],
 seguir:['Continuar','Weiter','Continue','Continuer'], cambiar:['Cambiar de lengua','Sprache wechseln','Change language','Changer de langue'],
 qNivel:['¿En qué nivel está?','Auf welchem Niveau sind Sie?','What is your level?','Quel est votre niveau ?'],
 nose:['No lo sé: hacer la prueba','Ich weiß es nicht: zum Test','Not sure: take the test','Je ne sais pas : faire le test'],
 de:['Alemán','Deutsch','German','Allemand'], en:['Inglés','Englisch','English','Anglais'], fr:['Francés','Französisch','French','Français'], es:['Español','Spanisch','Spanish','Espagnol'],
 leer:['Leer','Lesen','Read','Lire'], leerD:['Clásicos adaptados, con narración','Adaptierte Klassiker mit Lesung','Adapted classics, read aloud','Classiques adaptés et lus à voix haute'],
 jugar:['Practicar','Üben','Practise','S’exercer'], jugarD:['Doce dinámicas breves','Zwölf kurze Übungsformen','Twelve quick activities','Douze activités courtes'],
 gram:['Gramática','Grammatik','Grammar','Grammaire'], gramD:['Explicación y cuestionario','Erklärung und Quiz','Explanations and quizzes','Explications et quiz'],
 escribir:['Escribir','Schreiben','Write','Écrire'], escribirD:['Con corrección ortográfica','Mit Rechtschreibprüfung','With spell checking','Avec correction orthographique'],
 todo:['Todo el contenido','Alle Inhalte','All content','Tout le contenu'], itin:['Itinerario','Lernweg','Course','Parcours'], conj:['Conjugador','Konjugator','Conjugator','Conjugueur'], dic:['Diccionario','Wörterbuch','Dictionary','Dictionnaire'],
 biblioteca:['Biblioteca','Bibliothek','Library','Bibliothèque'], cultura:['Cultura','Kultur','Culture','Culture'], ling:['Lingüística','Linguistik','Linguistics','Linguistique'], ajustes:['Ajustes','Einstellungen','Settings','Réglages'],
 sabias:['¿Sabía que…?','Schon gewusst?','Did you know?','Le saviez-vous ?'], otra:['Otra','Noch eine','Another','Une autre'], variedad:['Una palabra, varios países','Ein Wort, mehrere Länder','One word, several countries','Un mot, plusieurs pays'],
 paises:['Países, historia y noticieros','Länder, Geschichte, Nachrichten','Countries, history, news','Pays, histoire, journaux'],
 cuatro:['Una palabra, cuatro lenguas','Ein Wort, vier Sprachen','One word, four languages','Un mot, quatre langues'], explorar:['Explorar por ámbito','Nach Bereich erkunden','Explore by field','Explorer par domaine'], herr:['Herramientas','Werkzeuge','Tools','Outils'],
 cerrar:['Cerrar','Schließen','Close','Fermer'], volver:['Volver','Zurück','Back','Retour'], portada:['Portada','Startseite','Front page','Page d’accueil'],
 bibT:['¿Qué nivel desea leer?','Auf welchem Niveau möchten Sie lesen?','Which level would you like to read?','À quel niveau souhaitez-vous lire ?'],
 obras:['obras','Werke','works','œuvres'], todas:['Todas','Alle','All','Toutes'], matriz:['Matriz de contenidos','Inhaltsmatrix','Content matrix','Matrice de contenus'], estante:['Estante','Regal','Shelf','Étagère'],
 escuchar:['Escuchar','Anhören','Listen','Écouter'], pausa:['Pausa','Pause','Pause','Pause'], velocidad:['Velocidad','Tempo','Speed','Vitesse'], pdf:['Cuadernillo PDF','PDF-Heft','PDF booklet','Livret PDF'],
 glosario:['Glosario','Glossar','Glossary','Glossaire'], actividades:['Actividades','Übungen','Activities','Activités'], tocar:['Toque una palabra subrayada para ver su significado.','Tippen Sie auf ein unterstrichenes Wort.','Tap an underlined word to see its meaning.','Touchez un mot souligné pour voir son sens.'],
 recortes:['Recortes de','Ausschnitte aus','Clippings from','Découpages tirés de'], contexto:['Contexto','Hintergrund','Background','Contexte'], ligada:['Gramática en este texto','Grammatik in diesem Text','Grammar in this text','Grammaire dans ce texte'], sigObra:['Siguiente lectura','Nächste Lektüre','Next reading','Lecture suivante'],
 g_quiz:['Concurso','Quiz','Quiz','Quiz'], g_quizD:['Contra el reloj, solo o por equipos','Auf Zeit, allein oder im Team','Beat the clock, solo or in teams','Contre la montre, seul ou en équipe'],
 g_pares:['Unir parejas','Paare bilden','Match pairs','Relier'], g_paresD:['Palabra y significado','Wort und Bedeutung','Word and meaning','Mot et sens'],
 g_memo:['Memoria','Memory','Memory','Mémory'], g_memoD:['Encuentre las parejas ocultas','Finden Sie die Paare','Find the hidden pairs','Trouvez les paires'],
 g_sa:['Sinónimos y antónimos','Synonyme und Antonyme','Synonyms and antonyms','Synonymes et antonymes'], g_saD:['Relacione por el sentido','Nach dem Sinn zuordnen','Match by sense','Associez par le sens'],
 g_huecos:['Completar el texto','Lückentext','Fill the gaps','Texte à trous'], g_huecosD:['Con banco de palabras','Mit Wortbank','With a word bank','Avec une banque de mots'],
 g_caza:['Cazapalabras','Wörterjagd','Word hunt','Chasse aux mots'], g_cazaD:['Localice palabras en un texto','Wörter im Text finden','Find words in a text','Repérez des mots dans un texte'],
 g_orden:['Ordenar la frase','Satz ordnen','Order the sentence','Remettre en ordre'], g_ordenD:['Palabra por palabra','Wort für Wort','Word by word','Mot à mot'],
 g_sucesos:['Ordenar los sucesos','Ereignisse ordnen','Order the events','Ordonner les faits'], g_sucesosD:['Reconstruya el relato','Geschichte rekonstruieren','Rebuild the story','Reconstituez le récit'],
 g_corrige:['Cazar el error','Fehler finden','Spot the mistake','Chasse à l’erreur'], g_corrigeD:['Escriba la forma correcta','Richtige Form schreiben','Write the right form','Écrivez la forme correcte'],
 g_dictado:['Dictado','Diktat','Dictation','Dictée'], g_dictadoD:['Escuche y escriba','Hören und schreiben','Listen and type','Écoutez et écrivez'],
 g_letras:['Letras sueltas','Buchstabensalat','Scrambled letters','Lettres mêlées'], g_letrasD:['Forme la palabra','Wort bilden','Build the word','Formez le mot'],
 g_clas:['Clasificar','Sortieren','Sort','Classer'], g_clasD:['Género o tipo de verbo','Genus oder Verbtyp','Gender or verb type','Genre ou type de verbe'],
 g_escribe:['Escritura libre','Freies Schreiben','Free writing','Écriture libre'], g_escribeD:['Con corrector','Mit Korrektur','With checker','Avec correcteur'],
 comprension:['Comprensión','Textverständnis','Comprehension','Compréhension'],
 comprobar:['Comprobar','Prüfen','Check','Vérifier'], repetir:['Otra ronda','Neue Runde','New round','Nouvelle partie'], masAct:['Más actividades','Weitere Übungen','More activities','Autres activités'],
 aciertos:['aciertos','richtig','correct','bonnes réponses'], racha:['racha','Serie','streak','série'], puntos:['puntos','Punkte','points','points'], pregunta:['Pregunta','Frage','Question','Question'],
 siguiente:['Siguiente','Weiter','Next','Suivant'], solucion:['Solución','Lösung','Answer','Solution'], turno:['Turno del equipo','Team am Zug','Team’s turn','Au tour de l’équipe'], equipos:['Equipos','Teams','Teams','Équipes'], solo:['Solo','Allein','Solo','Seul'], reloj:['Con tiempo','Mit Zeit','Timed','Chronométré'],
 busque:['Busque en el texto','Suchen Sie im Text','Find in the text','Cherchez dans le texte'], fin:['Terminado','Fertig','Done','Terminé'], pista:['Pista','Tipp','Hint','Indice'], borrar:['Borrar','Löschen','Clear','Effacer'],
 enOrden:['Pulse los sucesos en el orden en que ocurren.','Tippen Sie die Ereignisse in der richtigen Reihenfolge an.','Tap the events in the order they happen.','Touchez les faits dans l’ordre.'],
 enPares:['Pulse un elemento de cada columna.','Tippen Sie je ein Element pro Spalte an.','Tap one item in each column.','Touchez un élément de chaque colonne.'],
 enHuecos:['Pulse una palabra y después su hueco.','Tippen Sie auf ein Wort und dann auf die Lücke.','Tap a word, then its gap.','Touchez un mot, puis son trou.'],
 enClas:['Elija la categoría de cada palabra.','Wählen Sie die Kategorie.','Choose the category for each word.','Choisissez la catégorie de chaque mot.'],
 enCorr:['La forma marcada es incorrecta. Escriba la correcta.','Die markierte Form ist falsch. Schreiben Sie die richtige.','The marked form is wrong. Type the right one.','La forme marquée est fausse. Écrivez la bonne.'],
 corregir:['Revisar ortografía','Rechtschreibung prüfen','Check spelling','Vérifier l’orthographe'], palabras:['palabras','Wörter','words','mots'],
 corrAviso:['Al pulsar «Revisar», el texto se envía a LanguageTool, un servicio de código abierto. No incluya datos personales.','Beim Prüfen wird der Text an LanguageTool gesendet, einen Open-Source-Dienst. Bitte keine persönlichen Daten eingeben.','When you check, the text is sent to LanguageTool, an open-source service. Do not include personal data.','Lors de la vérification, le texte est envoyé à LanguageTool, un service open source. N’incluez pas de données personnelles.'],
 corrOk:['No se han detectado errores. Un corrector automático no detecta todos: relea el texto.','Keine Fehler gefunden. Kein automatisches Programm findet alle: Lesen Sie den Text noch einmal.','No mistakes found. No checker catches everything: reread your text.','Aucune erreur détectée. Aucun correcteur ne voit tout : relisez votre texte.'],
 corrNo:['El corrector no responde ahora. Puede activar el corrector del navegador (clic derecho en el texto).','Die Prüfung ist gerade nicht erreichbar. Nutzen Sie die Rechtschreibprüfung des Browsers.','The checker is not responding. You can use your browser’s spell checker.','Le correcteur ne répond pas. Vous pouvez utiliser celui du navigateur.'],
 corrLim:['Demasiadas consultas seguidas. Espere un minuto.','Zu viele Anfragen. Bitte warten Sie eine Minute.','Too many requests. Please wait a minute.','Trop de requêtes. Patientez une minute.'],
 voz:['Voz','Stimme','Voice','Voix'], vozAuto:['Automática (la más natural)','Automatisch (natürlichste)','Automatic (most natural)','Automatique (la plus naturelle)'], tema:['Tema','Design','Theme','Thème'], t_crema:['Papel','Papier','Paper','Papier'], t_blanco:['Blanco','Weiß','White','Blanc'], t_sepia:['Sepia','Sepia','Sepia','Sépia'], t_verde:['Verde','Grün','Green','Vert'], t_negro:['Noche','Nacht','Night','Nuit'],
 letra:['Letra y tamaño','Schrift und Größe','Typeface and size','Police et taille'], tamano:['Tamaño del texto','Textgröße','Text size','Taille du texte'], menor:['Reducir el texto','Text verkleinern','Smaller text','Réduire le texte'], mayor:['Aumentar el texto','Text vergrößern','Larger text','Agrandir le texte'],
 inter:['Interlineado','Zeilenabstand','Line spacing','Interligne'], marg:['Márgenes','Ränder','Margins','Marges'], alin:['Alineación','Ausrichtung','Alignment','Alignement'], a_comp:['Compacto','Eng','Tight','Serré'], a_norm:['Normal','Normal','Normal','Normal'], a_amp:['Amplio','Weit','Wide','Large'], a_est:['Estrecho','Schmal','Narrow','Étroit'], a_izq:['Izquierda','Links','Left','Gauche'], a_just:['Justificada','Blocksatz','Justified','Justifiée'], defecto:['Restablecer','Zurücksetzen','Reset','Réinitialiser'], idioma:['Idioma de la interfaz','Sprache der Oberfläche','Interface language','Langue de l’interface'], progreso:['Mi progreso','Mein Fortschritt','My progress','Ma progression'],
 n_A1:['Primeras palabras','Erste Wörter','First words','Premiers mots'], n_A2:['Lo cotidiano','Alltag','Everyday life','Le quotidien'], n_B1:['Contar y opinar','Erzählen und meinen','Tell and discuss','Raconter et opiner'], n_B2:['Argumentar','Argumentieren','Argue','Argumenter'], n_C1:['Matizar','Nuancieren','Nuance','Nuancer'], n_C2:['Dominar el estilo','Stil beherrschen','Master style','Maîtriser le style'],
 w_A1:['Presente al personaje principal en cinco frases.','Stellen Sie die Hauptfigur in fünf Sätzen vor.','Introduce the main character in five sentences.','Présentez le personnage principal en cinq phrases.'],
 w_A2:['Cuente la historia en pasado, en unas 60 palabras.','Erzählen Sie die Geschichte in der Vergangenheit (etwa 60 Wörter).','Retell the story in the past (about 60 words).','Racontez l’histoire au passé (environ 60 mots).'],
 w_B1:['Escriba una carta de un personaje a otro (unas 100 palabras).','Schreiben Sie einen Brief von einer Figur an eine andere (etwa 100 Wörter).','Write a letter from one character to another (about 100 words).','Écrivez une lettre d’un personnage à un autre (environ 100 mots).'],
 w_B2:['¿Está de acuerdo con el desenlace? Argumente en unas 150 palabras.','Sind Sie mit dem Ausgang einverstanden? Argumentieren Sie (etwa 150 Wörter).','Do you agree with the ending? Argue your view (about 150 words).','Approuvez-vous le dénouement ? Argumentez (environ 150 mots).'],
 w_C1:['Analice la perspectiva narrativa y su efecto (unas 200 palabras).','Analysieren Sie die Erzählperspektive und ihre Wirkung (etwa 200 Wörter).','Analyse the narrative viewpoint and its effect (about 200 words).','Analysez le point de vue narratif et son effet (environ 200 mots).'],
 w_C2:['Reescriba un párrafo con otro registro y comente las decisiones tomadas.','Schreiben Sie einen Absatz in einem anderen Register um und kommentieren Sie Ihre Entscheidungen.','Rewrite a paragraph in another register and comment on your choices.','Réécrivez un paragraphe dans un autre registre et commentez vos choix.'],
 masc:['masculino','Maskulinum','masculine','masculin'], fem:['femenino','Femininum','feminine','féminin'], obra:['Obra','Werk','Work','Œuvre'], lengua:['Lengua','Sprache','Language','Langue'], refer:['Obra de consulta','Nachschlagewerk','Reference book','Ouvrage de référence'], vocab:['Vocabulario','Wortschatz','Vocabulary','Vocabulaire'], larga:['Edición larga · 12 capítulos','Langfassung · 12 Kapitel','Long edition · 12 chapters','Édition longue · 12 chapitres']
};
const IX={es:0,de:1,en:2,fr:3};
window.UI={
  l:()=>(window.INTERFAZ?INTERFAZ.get():(function(){ try{ return localStorage.getItem('da-ui')||'es'; }catch(e){ return 'es'; } })()),
  t(k){ const r=T[k]; return r?r[IX[UI.l()]||0]:k; },
  /* lengua de apoyo de los ejercicios de léxico: la de la interfaz; si coincide con la que se estudia, español o inglés */
  apoyo(l){ const u=UI.l(); return u!==l?u:(l==='es'?'en':'es'); },
  claves:T
};
})();
