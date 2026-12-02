// "Every Bit of the Way": the reading of the pictogram, shown only behind "Show me".
// Source: the booklet's decoding protocol (kept locally in src/docs/bits/decoding_protocol.md).
// Keep the web wording consistent with the printed booklet, and keep what is measured, what is
// drawn and what is convention clearly separated. Bodies are Markdown.
// Spanish: translated from the booklet text; check before launch.
type L = { en: string; es: string };

export const conventions: { title: L; body: L } = {
  title: { en: 'How to read it', es: 'Cómo leerlo' },
  body: {
    en: `- **Bit order:** row by row, top to bottom; within a row, left to right.
- **Polarity:** 1 = filled, 0 = empty.
- **Numbers:** written vertically, most significant bit at the top, with one *marker* pixel directly under the last bit to show where the number ends. Tables (the element key and the amino-acid blocks) have no marker: every column in a table has the same height.
- **Text:** 7-bit ASCII, read row by row across its rows.
- **Colour:** presentation only. The black-and-white version contains every piece of information.`,
    es: `- **Orden de los bits:** fila por fila, de arriba hacia abajo; dentro de cada fila, de izquierda a derecha.
- **Polaridad:** 1 = lleno, 0 = vacío.
- **Números:** escritos en vertical, con el bit más significativo arriba y un píxel *marcador* justo debajo del último bit para indicar dónde termina el número. Las tablas (la clave de elementos y los bloques de aminoácidos) no llevan marcador: todas las columnas de una tabla tienen la misma altura.
- **Texto:** ASCII de 7 bits, leído fila por fila a lo largo de sus filas.
- **Color:** solo de presentación. La versión en blanco y negro contiene toda la información.`,
  },
};

export const sections: { title: L; rows: string; body: L }[] = [
  {
    title: { en: 'Contact', es: 'Contacto' },
    rows: '1–16',
    body: {
      en: `- Row 1: runs of 2, 3, 5 and 7 pixels, the first prime numbers, as in *Contact*.
- Rows 2–6: the numbers 1 to 10, the key to every other number in the message.
- Rows 9–16: a radio dish, its platform suspended above a deep reflector, beside six numbers, 18 20 39 and 66 45 10: **18° 20′ 39″ N, 66° 45′ 10″ W, the Arecibo Observatory, Puerto Rico.** The 1974 message left from here.`,
      es: `- Fila 1: grupos de 2, 3, 5 y 7 píxeles, los primeros números primos, como en *Contact*.
- Filas 2–6: los números del 1 al 10, la clave para todos los demás números del mensaje.
- Filas 9–16: una antena de radio, con su plataforma suspendida sobre un reflector profundo, junto a seis números, 18 20 39 y 66 45 10: **18° 20′ 39″ N, 66° 45′ 10″ O, el Observatorio de Arecibo, Puerto Rico.** De aquí salió el mensaje de 1974.`,
    },
  },
  {
    title: { en: 'Detection', es: 'Detección' },
    rows: '19–23',
    body: {
      en: `Two gold electrodes facing each other across a nanometre-scale gap, with a molecule bridging it: ELIE, the Electronic Life-detection Instrument for Enceladus/Europa. The three-dot bridge means "a molecule connecting two sides"; watch for it again.`,
      es: `Dos electrodos de oro, uno frente al otro, separados por una brecha de escala nanométrica, con una molécula que la atraviesa: ELIE, el Instrumento Electrónico de Detección de Vida para Encélado/Europa. El puente de tres puntos significa "una molécula que conecta dos lados"; búscalo de nuevo más adelante.`,
    },
  },
  {
    title: { en: 'Life or non-life?', es: '¿Vida o no-vida?' },
    rows: '26–62',
    body: {
      en: `- **Rows 26–30, the elements of life:** 1, 6, 7, 8, 16 and 15 = **H, C, N, O, S and P** (CHNOPS). The first five are in the order used by the blocks below; phosphorus comes last because it is essential to life (DNA, ATP, membranes) but is in none of these four molecules.
- **Rows 33–36, four amino acids in one line,** each a block of five columns counting H, C, N, O, S:
  - **glycine C₂H₅NO₂**, the simplest, with the largest gap of the four (12.28 eV); found in living and non-living samples alike;
  - **tryptophan C₁₁H₁₂N₂O₂**, aromatic, the smallest gap in the database (9.29 eV); found only in samples from living systems;
  - **methionine C₅H₁₁NO₂S**, which carries the sulfur (11.60 eV); among natural samples, found only in living ones, though it also forms in laboratory simulations of the early Earth;
  - **proline C₅H₉NO₂**, whose side chain closes into a ring that bends protein chains (12.07 eV); found only in samples from living systems.
- **Rows 39–47, the HOMO–LUMO gap.** Left: a molecule at rest. Two empty levels on top, two filled levels below, each with its pair of electrons sitting just above the line. The small arrow is light. Right: the same molecule after absorbing it; one electron has jumped from the highest filled level (HOMO) to the lowest empty one (LUMO). The empty rows it crossed are the gap.
- **Rows 50–62, LUMOS,** spelled out, followed by two boxplots on one gap axis. The gap grows from left (reactive, 9.26 eV) to right (stable, 12.48 eV), 0.14 eV per column. Each boxplot is three rows tall: a hollow box from the first to the third quartile with the median inside, whiskers with end caps reaching 1.5 times the box width, and outliers as single dots.
  - Upper boxplot (followed by the **marker for life**): every amino acid detected in biotic samples (1,520 detections; box 11.77–11.96–12.10 eV). The dots far to the left are tryptophan, tyrosine, phenylalanine and histidine (tryptophan is one of the four molecules above).
  - Lower boxplot: every amino acid detected in abiotic samples, natural and simulated (2,020 detections; box 11.81–11.89–12.03 eV). Its leftmost dots are phenylalanine and histidine from laboratory simulations; nothing reaches tryptophan or tyrosine.

*Life needs a wide range of reactivity, reactive molecules for catalysis and stable ones for structure; non-life does not.*`,
      es: `- **Filas 26–30, los elementos de la vida:** 1, 6, 7, 8, 16 y 15 = **H, C, N, O, S y P** (CHNOPS). Los primeros cinco están en el orden que usan los bloques de abajo; el fósforo va al final porque es esencial para la vida (ADN, ATP, membranas), pero no está en ninguna de estas cuatro moléculas.
- **Filas 33–36, cuatro aminoácidos en una línea,** cada uno un bloque de cinco columnas que cuenta H, C, N, O, S:
  - **glicina C₂H₅NO₂**, la más sencilla, con la brecha más grande de las cuatro (12.28 eV); aparece por igual en muestras con vida y sin vida;
  - **triptófano C₁₁H₁₂N₂O₂**, aromático, la brecha más pequeña de la base de datos (9.29 eV); aparece solo en muestras de sistemas vivos;
  - **metionina C₅H₁₁NO₂S**, la que lleva el azufre (11.60 eV); entre las muestras naturales, aparece solo en las vivas, aunque también se forma en simulaciones de laboratorio de la Tierra primitiva;
  - **prolina C₅H₉NO₂**, cuya cadena lateral se cierra en un anillo que dobla las cadenas de proteínas (12.07 eV); aparece solo en muestras de sistemas vivos.
- **Filas 39–47, la brecha HOMO–LUMO.** Izquierda: una molécula en reposo. Dos niveles vacíos arriba y dos niveles llenos abajo, cada uno con su par de electrones justo encima de la línea. La flechita es la luz. Derecha: la misma molécula después de absorberla; un electrón saltó del nivel lleno más alto (HOMO) al nivel vacío más bajo (LUMO). Las filas vacías que cruzó son la brecha.
- **Filas 50–62, LUMOS,** deletreado, seguido de dos diagramas de caja sobre un mismo eje de brecha. La brecha crece de izquierda (reactiva, 9.26 eV) a derecha (estable, 12.48 eV), 0.14 eV por columna. Cada diagrama tiene tres filas de alto: una caja hueca del primer al tercer cuartil con la mediana adentro, bigotes con remates que llegan a 1.5 veces el ancho de la caja, y los valores atípicos como puntos sueltos.
  - Diagrama de arriba (seguido del **marcador de vida**): todos los aminoácidos detectados en muestras bióticas (1,520 detecciones; caja 11.77–11.96–12.10 eV). Los puntos bien a la izquierda son triptófano, tirosina, fenilalanina e histidina (el triptófano es una de las cuatro moléculas de arriba).
  - Diagrama de abajo: todos los aminoácidos detectados en muestras abióticas, naturales y simuladas (2,020 detecciones; caja 11.81–11.89–12.03 eV). Sus puntos más a la izquierda son fenilalanina e histidina de simulaciones de laboratorio; nada llega al triptófano ni a la tirosina.

*La vida necesita una gran variedad de reactividad, moléculas reactivas para la catálisis y estables para la estructura; la no-vida no.*`,
    },
  },
  {
    title: { en: 'Confirmation', es: 'Confirmación' },
    rows: '65–69',
    body: {
      en: `**Alanine** and its mirror image across a dotted mirror plane (three dots). In each drawing:
- the wedge is the CH₃ group coming toward the viewer;
- the chain runs from the carboxyl group (two oxygens) through the central carbon to the nitrogen;
- the hydrogen is implied.

The life marker sits under **L-alanine**, the form life uses. Handedness is a second, independent test.`,
      es: `La **alanina** y su imagen en espejo a ambos lados de un plano de espejo punteado (tres puntos). En cada dibujo:
- la cuña es el grupo CH₃ que sale hacia quien mira;
- la cadena va del grupo carboxilo (dos oxígenos), pasa por el carbono central y llega al nitrógeno;
- el hidrógeno está implícito.

El marcador de vida está debajo de la **L-alanina**, la forma que usa la vida. La quiralidad es una segunda prueba, independiente.`,
    },
  },
  {
    title: { en: 'Where', es: 'Dónde' },
    rows: '72–76',
    body: {
      en: `The Sun and eight planets. Raised: Mars, and Europa and Enceladus touching the corners of Jupiter and Saturn, the worlds where this search could be done. Lowered toward the people below: Earth, home.`,
      es: `El Sol y ocho planetas. Elevados: Marte, y Europa y Encélado tocando las esquinas de Júpiter y Saturno, los mundos donde podría hacerse esta búsqueda. Bajada hacia las personas de abajo: la Tierra, nuestro hogar.`,
    },
  },
  {
    title: { en: 'Humanity', es: 'Humanidad' },
    rows: '79–90',
    body: {
      en: `Two people, joined by the same three-dot bridge as the molecule in section 2. On either side: **2021** and **2026**.`,
      es: `Dos personas, unidas por el mismo puente de tres puntos que la molécula de la sección 2. A cada lado: **2021** y **2026**.`,
    },
  },
  {
    title: { en: 'Thank you', es: 'Gracias' },
    rows: '93–95',
    body: {
      en: `\`GRACIAS\`. Rows 96–97 are blank.`,
      es: `\`GRACIAS\`. Las filas 96–97 están en blanco.`,
    },
  },
];

export const kinds: { title: L; rows: { kind: L; content: L }[] } = {
  title: { en: 'What is measured, what is drawn, what is invented', es: 'Qué se midió, qué se dibujó, qué se inventó' },
  rows: [
    {
      kind: { en: 'Exact, from data', es: 'Exacto, de datos' },
      content: {
        en: 'Prime pulses, counting, element numbers, molecular formulas (RDKit), the four amino-acid formulas and gaps, the LUMOS boxplots (database release 2026-11-21, ωB97X-D3/def2-TZVP; the values behind the article’s Fig. 1c), the Arecibo coordinates, 2021 and 2026.',
        es: 'Los pulsos primos, el conteo, los números de los elementos, las fórmulas moleculares (RDKit), las fórmulas y brechas de los cuatro aminoácidos, los diagramas de caja de LUMOS (versión de la base de datos del 2026-11-21, ωB97X-D3/def2-TZVP; los valores detrás de la Fig. 1c del artículo), las coordenadas de Arecibo, 2021 y 2026.',
      },
    },
    {
      kind: { en: 'Conceptual drawings', es: 'Dibujos conceptuales' },
      content: {
        en: 'The Arecibo dish, ELIE’s geometry, the ground and excited energy levels, the alanine pair, the solar system, the figures.',
        es: 'La antena de Arecibo, la geometría de ELIE, los niveles de energía en reposo y excitados, el par de alaninas, el sistema solar, las figuras.',
      },
    },
    {
      kind: { en: 'Human conventions', es: 'Convenciones humanas' },
      content: {
        en: 'Degrees-minutes-seconds coordinates, ASCII text.',
        es: 'Las coordenadas en grados, minutos y segundos; el texto en ASCII.',
      },
    },
    {
      kind: { en: 'Simplifications to state', es: 'Simplificaciones a declarar' },
      content: {
        en: 'Chirality colours: the mirror form of alanine is coloured as non-life, but non-life makes both forms in about equal amounts. LUMOS boxplots: each column is a 0.14 eV bin, aligned so that Cys (11.63 eV) and the lowest natural-abiotic gap (11.65 eV) fall in different columns; the abiotic box pools natural and simulated samples. The alanine drawings are schematic skeletal formulas; their handedness is verified with RDKit.',
        es: 'Colores de quiralidad: la forma en espejo de la alanina está coloreada como no-vida, pero la no-vida produce ambas formas en cantidades más o menos iguales. Diagramas de caja de LUMOS: cada columna es un intervalo de 0.14 eV, alineado para que la Cys (11.63 eV) y la brecha abiótica natural más baja (11.65 eV) caigan en columnas distintas; la caja abiótica combina muestras naturales y simuladas. Los dibujos de alanina son fórmulas esqueléticas esquemáticas; su quiralidad se verificó con RDKit.',
      },
    },
  ],
};

// Part IV of the booklet: lets anyone check their copy of the message.
export const verification = {
  ones: 519,
  sha256: '4d853693a97e8c1fd47c1d76ad6ef8fece3beee51e14933b06e5fe7e847e1678',
  label: { en: 'Check your copy', es: 'Verifica tu copia' },
  text: {
    en: '2,231 bits, 519 of them ones. SHA-256 of the string of 0 and 1 characters:',
    es: '2,231 bits, 519 de ellos unos. SHA-256 de la cadena de caracteres 0 y 1:',
  },
};

// A short note on the gift and how it was made (shown last on the page).
export const giftNote = {
  en: [
    'I made this as a gift for my PhD advisor. It borrows the format of the Arecibo message, the 1,679-bit greeting sent from Puerto Rico’s Arecibo Observatory in 1974: a string of ones and zeros that becomes a picture only when it’s wrapped at the right width.',
    'This one runs 2,231 bits, 23 columns by 97 rows, and tells the story of my PhD. The audio uses frequency-shift keying inspired by the 1974 broadcast, at its pace of 10 bits per second. The original’s tones were 10 Hz apart on a 2,380 MHz carrier, too close for the ear, so here 0 is A (440 Hz) and 1 is the E above it (660 Hz), a musical fifth. It lasts 3 minutes 43 seconds.',
  ],
  es: [
    'Hice esto como regalo para mi mentor de doctorado. Toma prestado el formato del mensaje de Arecibo, el saludo de 1,679 bits que se envió desde el Observatorio de Arecibo, en Puerto Rico, en 1974: una cadena de unos y ceros que solo se convierte en imagen cuando se acomoda al ancho correcto.',
    'Este tiene 2,231 bits, 23 columnas por 97 filas, y cuenta la historia de mi doctorado. El audio usa modulación por desplazamiento de frecuencia inspirada en la transmisión de 1974, a su mismo ritmo de 10 bits por segundo. Los tonos del original estaban a 10 Hz de distancia sobre una portadora de 2,380 MHz, demasiado cerca para el oído, así que aquí el 0 es La (440 Hz) y el 1 es el Mi de arriba (660 Hz), una quinta musical. Dura 3 minutos y 43 segundos.',
  ],
};
