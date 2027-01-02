/* =====================================================================
   BANCO DE ACTIVIDADES · común a las cuatro lenguas
   BANCO.lex[nivel]: 'español|Deutsch|English|français' (filas alineadas:
     sirven para cualquier lengua meta y cualquier lengua de apoyo).
     En francés se usa «un / une» cuando la elisión ocultaría el género.
   BANCO.sa[lengua][nivel]: 'a=b' sinónimos · 'a≠b' antónimos
   BANCO.vreg.en: verbos regulares e irregulares para clasificar
   ===================================================================== */
const BANCO={
lex:{
A1:`la casa|das Haus|the house|la maison
el libro|das Buch|the book|le livre
la mesa|der Tisch|the table|la table
la silla|der Stuhl|the chair|la chaise
el pan|das Brot|the bread|le pain
la leche|die Milch|the milk|le lait
el agua|das Wasser|the water|l’eau (f.)
la manzana|der Apfel|the apple|la pomme
el perro|der Hund|the dog|le chien
el gato|die Katze|the cat|le chat
la ventana|das Fenster|the window|la fenêtre
la puerta|die Tür|the door|la porte
la ciudad|die Stadt|the city|la ville
la calle|die Straße|the street|la rue
el tren|der Zug|the train|le train
el amigo|der Freund|the friend|un ami
la hermana|die Schwester|the sister|la sœur
el día|der Tag|the day|le jour
la noche|die Nacht|the night|la nuit
la semana|die Woche|the week|la semaine
comer|essen|to eat|manger
beber|trinken|to drink|boire
dormir|schlafen|to sleep|dormir
leer|lesen|to read|lire
escribir|schreiben|to write|écrire
comprar|kaufen|to buy|acheter
grande|groß|big|grand
pequeño|klein|small|petit
nuevo|neu|new|nouveau
cansado|müde|tired|fatigué`,
A2:`el viaje|die Reise|the trip|le voyage
la maleta|der Koffer|the suitcase|la valise
el aeropuerto|der Flughafen|the airport|un aéroport
la lluvia|der Regen|the rain|la pluie
la cocina|die Küche|the kitchen|la cuisine
el regalo|das Geschenk|the present|le cadeau
la fiesta|das Fest|the party|la fête
el cumpleaños|der Geburtstag|the birthday|un anniversaire
la salud|die Gesundheit|the health|la santé
el dolor|der Schmerz|the pain|la douleur
la entrada|die Eintrittskarte|the ticket|le billet
el vecino|der Nachbar|the neighbour|le voisin
la montaña|der Berg|the mountain|la montagne
el bosque|der Wald|the forest|la forêt
la ropa|die Kleidung|the clothes|les vêtements
el mercado|der Markt|the market|le marché
la cuenta|die Rechnung|the bill|une addition
el consejo|der Rat|the advice|le conseil
olvidar|vergessen|to forget|oublier
ayudar|helfen|to help|aider
invitar|einladen|to invite|inviter
esperar|warten|to wait|attendre
contar|erzählen|to tell|raconter
perder|verlieren|to lose|perdre
barato|billig|cheap|bon marché
enfermo|krank|ill|malade
peligroso|gefährlich|dangerous|dangereux
aburrido|langweilig|boring|ennuyeux`,
B1:`la experiencia|die Erfahrung|the experience|une expérience
el desarrollo|die Entwicklung|the development|le développement
la sociedad|die Gesellschaft|the society|la société
el medio ambiente|die Umwelt|the environment|un environnement
la solicitud de empleo|die Bewerbung|the job application|la candidature
la decisión|die Entscheidung|the decision|la décision
el miedo|die Angst|the fear|la peur
la costumbre|die Gewohnheit|the habit|une habitude
el derecho|das Recht|the right|le droit
la investigación|die Forschung|the research|la recherche
la noticia|die Nachricht|the news|la nouvelle
el éxito|der Erfolg|the success|le succès
la ventaja|der Vorteil|the advantage|un avantage
el objetivo|das Ziel|the goal|un objectif
la oportunidad|die Chance|the opportunity|une occasion
la confianza|das Vertrauen|the trust|la confiance
mejorar|verbessern|to improve|améliorer
influir|beeinflussen|to influence|influencer
prometer|versprechen|to promise|promettre
evitar|vermeiden|to avoid|éviter
comparar|vergleichen|to compare|comparer
rechazar|ablehnen|to reject|refuser
responsable|verantwortlich|responsible|responsable
orgulloso|stolz|proud|fier
necesario|notwendig|necessary|nécessaire
extraño|seltsam|strange|étrange`,
B2:`el prejuicio|das Vorurteil|the prejudice|le préjugé
la igualdad|die Gleichheit|the equality|une égalité
el conocimiento|das Wissen|the knowledge|la connaissance
la herencia|das Erbe|the inheritance|un héritage
la hipótesis|die Hypothese|the hypothesis|une hypothèse
el comportamiento|das Verhalten|the behaviour|le comportement
la prueba|der Beweis|the evidence|la preuve
el esfuerzo|die Anstrengung|the effort|un effort
la escasez|der Mangel|the shortage|la pénurie
la tendencia|die Tendenz|the trend|la tendance
el compromiso|das Engagement|the commitment|un engagement
la medida|die Maßnahme|the measure|la mesure
la convivencia|das Zusammenleben|the coexistence|la cohabitation
el juicio|das Urteil|the judgement|le jugement
suponer|annehmen|to assume|supposer
exigir|fordern|to demand|exiger
rendirse|aufgeben|to give up|abandonner
fomentar|fördern|to promote|encourager
engañar|täuschen|to deceive|tromper
aumentar|zunehmen|to increase|augmenter
fiable|zuverlässig|reliable|fiable
escéptico|skeptisch|sceptical|sceptique
imprescindible|unentbehrlich|indispensable|indispensable
ambiguo|mehrdeutig|ambiguous|ambigu`,
C1:`el matiz|die Nuance|the nuance|la nuance
la coherencia|der Zusammenhang|the coherence|la cohérence
el supuesto|die Voraussetzung|the assumption|le présupposé
la discrepancia|die Abweichung|the discrepancy|la divergence
el alcance|die Tragweite|the scope|la portée
la contradicción|der Widerspruch|the contradiction|la contradiction
la percepción|die Wahrnehmung|the perception|la perception
el planteamiento|der Ansatz|the approach|une approche
la índole|die Beschaffenheit|the nature|la nature
el rigor|die Strenge|the rigour|la rigueur
la incertidumbre|die Ungewissheit|the uncertainty|une incertitude
el entorno|das Umfeld|the surroundings|un entourage
abarcar|umfassen|to encompass|englober
refutar|widerlegen|to refute|réfuter
subrayar|hervorheben|to emphasise|souligner
deducir|ableiten|to infer|déduire
socavar|untergraben|to undermine|saper
abordar|angehen|to tackle|aborder
exhaustivo|umfassend|exhaustive|exhaustif
reacio|abgeneigt|reluctant|réticent
sutil|subtil|subtle|subtil
vigente|geltend|in force|en vigueur`,
C2:`la perspicacia|der Scharfsinn|the acumen|la perspicacité
el menosprecio|die Geringschätzung|the disdain|le mépris
la idiosincrasia|die Eigentümlichkeit|the idiosyncrasy|une idiosyncrasie
el quid|der Kern|the crux|le nœud
el agravio|die Kränkung|the affront|un affront
la parquedad|die Wortkargheit|the terseness|le laconisme
la fugacidad|die Flüchtigkeit|the transience|la fugacité
el cariz|der Anstrich|the complexion|la tournure
la osadía|die Kühnheit|the audacity|une audace
el embuste|die Lüge|the falsehood|le mensonge
dilucidar|erhellen|to elucidate|élucider
menoscabar|beeinträchtigen|to impair|porter atteinte à
zaherir|verhöhnen|to mock|railler
eludir|umgehen|to circumvent|éluder
atisbar|erspähen|to glimpse|entrevoir
paliar|lindern|to alleviate|pallier
ecuánime|ausgeglichen|even-handed|équanime
prolijo|weitschweifig|long-winded|prolixe
inefable|unsagbar|ineffable|ineffable
baladí|belanglos|trifling|futile`
},
sa:{
de:{
A1:'groß≠klein;alt≠neu;warm≠kalt;schnell≠langsam;teuer≠billig;kommen≠gehen;fragen≠antworten;hell≠dunkel',
A2:'beginnen=anfangen;schön=hübsch;reden=sprechen;gesund≠krank;finden≠verlieren;voll≠leer;früh≠spät;fleißig≠faul',
B1:'bekommen=erhalten;schwierig=kompliziert;plötzlich=auf einmal;erlauben≠verbieten;der Vorteil≠der Nachteil;ablehnen≠annehmen;öffentlich≠privat;mutig≠feige',
B2:'zuverlässig=verlässlich;beenden=abschließen;ausreichend=genügend;zunehmen≠abnehmen;der Mangel≠der Überfluss;freiwillig≠gezwungen;vergänglich≠dauerhaft;beweisen≠widerlegen',
C1:'hervorheben=betonen;die Tragweite=das Ausmaß;bezweifeln=anzweifeln;konkret≠abstrakt;befürworten≠ablehnen;vorläufig≠endgültig;ausführlich≠knapp;verschärfen≠entschärfen',
C2:'der Scharfsinn=die Klugheit;verhöhnen=verspotten;belanglos=unerheblich;weitschweifig≠bündig;der Hochmut≠die Demut;lindern≠verschlimmern;verklären≠entzaubern;freigebig≠geizig'},
en:{
A1:'big≠small;new≠old;hot≠cold;fast≠slow;open≠closed;happy≠sad;early≠late;quick=fast',
A2:'start=begin;trip=journey;ill=sick;cheap≠expensive;remember≠forget;safe≠dangerous;boring≠interesting;win≠lose',
B1:'improve≠worsen;accept≠refuse;brave=courageous;choose=select;increase≠decrease;polite≠rude;admit≠deny;enough=sufficient',
B2:'reliable=dependable;assume=suppose;shortage≠surplus;encourage≠discourage;temporary≠permanent;deceive=mislead;vague≠precise;thorough=meticulous',
C1:'reluctant≠eager;undermine≠strengthen;emphasise=stress;scarce≠abundant;hinder=impede;concise≠verbose;plausible=credible;blunt≠tactful',
C2:'terse=laconic;alleviate≠aggravate;candid=forthright;ephemeral≠enduring;magnanimous≠petty;elucidate≠obscure;trifling=negligible;parsimonious≠lavish'},
fr:{
A1:'grand≠petit;chaud≠froid;jour≠nuit;ouvert≠fermé;jeune≠vieux;content=heureux;entrer≠sortir;facile≠difficile',
A2:'commencer≠finir;oublier≠se souvenir;gagner≠perdre;le début≠la fin;habiter=vivre;joli=beau;gentil≠méchant;plein≠vide',
B1:'améliorer≠aggraver;accepter≠refuser;augmenter≠diminuer;obligatoire≠facultatif;étrange=bizarre;content=satisfait;permettre≠interdire;le bonheur≠le malheur',
B2:'fiable=sûr;tromper=duper;la pénurie≠l’abondance;encourager≠décourager;provisoire≠définitif;ancien≠récent;exiger=réclamer;ambigu≠clair',
C1:'souligner=mettre en évidence;réticent≠enthousiaste;concis≠prolixe;entraver=gêner;renforcer≠affaiblir;explicite≠implicite;la rigueur≠le laxisme;aborder=traiter',
C2:'la perspicacité=la clairvoyance;pallier=atténuer;éphémère≠durable;l’audace≠la timidité;railler=se moquer de;futile≠sérieux;magnanime≠mesquin;corroborer≠infirmer'},
es:{
A1:'grande≠pequeño;nuevo≠viejo;frío≠caliente;abrir≠cerrar;contento=feliz;subir≠bajar;rápido≠lento;bonito≠feo',
A2:'empezar=comenzar;encontrar≠perder;barato≠caro;recordar≠olvidar;enfermo≠sano;aburrido≠divertido;contestar=responder;lleno≠vacío',
B1:'aumentar≠disminuir;permitir≠prohibir;valiente≠cobarde;lograr=conseguir;extraño=raro;ventaja≠inconveniente;aceptar≠rechazar;sincero≠mentiroso',
B2:'imprescindible=indispensable;escasez≠abundancia;fomentar=promover;provisional≠definitivo;fiable=confiable;engañar=embaucar;apoyar≠oponerse;ambiguo≠inequívoco',
C1:'reacio≠dispuesto;refutar≠corroborar;exhaustivo≠somero;subrayar=recalcar;vigente≠derogado;socavar=minar;conciso≠prolijo;acentuar≠atenuar',
C2:'baladí=nimio;paliar=mitigar;ecuánime≠parcial;osadía≠pusilanimidad;dilucidar=esclarecer;efímero≠perenne;lacónico≠locuaz;dadivoso≠tacaño'}
},
vreg:{en:{A1:{Regular:['play','work','watch','help','live','walk'],Irregular:['go','eat','see','buy','write','drink']},
A2:{Regular:['visit','carry','stop','arrive','cook','invite'],Irregular:['take','find','lose','tell','forget','wear']},
B1:{Regular:['improve','avoid','promise','reach','argue','compare'],Irregular:['choose','break','catch','hide','rise','lend']},
B2:{Regular:['assume','deceive','demand','promote','threaten','complain'],Irregular:['bear','seek','spread','swear','shrink','strive']},
C1:{Regular:['undermine','hinder','infer','emphasise','tackle','convey'],Irregular:['forgo','overcome','withstand','undergo','cling','bind']},
C2:{Regular:['circumvent','elucidate','impair','mock','allay','quell'],Irregular:['beseech','forsake','slay','tread','beget','smite']}}}
};
