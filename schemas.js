export function ouvrirSchemas(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  /* =================================
     BIBLIOTHEQUE DES SYMBOLES
     ================================= */

  const symboles = [
    [
      'Résistance',
      'R',
      'passif',
      `<path d="M50 5 V25 M50 75 V95"/>
       <rect x="35" y="25" width="30" height="50"/>`,
      'Limite le courant électrique.',
    ],

    [
      'Condensateur',
      'C',
      'passif',
      `<path d="M50 5 V43 M25 43 H75
                M25 57 H75 M50 57 V95"/>`,
      'Stocke de l’énergie dans un champ électrique.',
    ],

    [
      'Bobine',
      'L',
      'passif',
      `<path d="M50 5 V20
       C75 20 75 35 50 35
       C75 35 75 50 50 50
       C75 50 75 65 50 65
       C75 65 75 80 50 80 V95"/>`,
      'Stocke de l’énergie dans un champ magnétique.',
    ],

    [
      'Fusible',
      'F',
      'protection',
      `<path d="M50 5 V95"/>
       <rect x="38" y="25" width="24" height="50"/>`,
      'Protection contre les surintensités.',
    ],

    [
      'Disjoncteur',
      'QF',
      'protection',
      `<path d="M50 5 V28 M50 72 V95
                M50 72 L70 28"/>
       <rect x="43" y="39" width="14" height="14"/>`,
      'Appareil de coupure et de protection.',
    ],

    [
      'Contact NO',
      'NO',
      'commande',
      `<path d="M50 5 V30 M50 70 V95
                M50 70 L72 30"/>
       <circle cx="50" cy="30" r="2"/>
       <circle cx="50" cy="70" r="2"/>`,
      'Contact normalement ouvert.',
    ],

    [
      'Contact NC',
      'NC',
      'commande',
      `<path d="M50 5 V95 M34 35 L65 60"/>`,
      'Contact normalement fermé.',
    ],

    [
      'Bouton-poussoir NO',
      'S',
      'commande',
      `<path d="M50 5 V30 M50 70 V95
                M50 70 L70 30
                M75 50 H88 M88 35 V65"/>`,
      'Commande momentanée à fermeture.',
    ],

    [
      'Bouton-poussoir NC',
      'S',
      'commande',
      `<path d="M50 5 V95 M35 35 L65 60
                M68 50 H88 M88 35 V65"/>`,
      'Commande momentanée à ouverture.',
    ],

    [
      'Bobine de contacteur',
      'KM',
      'commande',
      `<path d="M50 5 V30 M50 70 V95"/>
       <rect x="20" y="30" width="60" height="40"/>`,
      'Actionne les contacts du contacteur.',
    ],

    [
      'Relais',
      'KA',
      'commande',
      `<path d="M50 5 V30 M50 70 V95"/>
       <rect x="20" y="30" width="60" height="40"/>
       <path d="M25 35 L75 65"/>`,
      'Assure une fonction de commande.',
    ],

    [
      'Lampe',
      'H',
      'recepteur',
      `<path d="M50 5 V25 M50 75 V95"/>
       <circle cx="50" cy="50" r="25"/>
       <path d="M32 32 L68 68 M68 32 L32 68"/>`,
      'Récepteur lumineux.',
    ],

    [
      'Moteur triphasé',
      'M',
      'recepteur',
      `<path d="M35 5 V25 M50 5 V22 M65 5 V25"/>
       <circle cx="50" cy="55" r="33"/>
       <text x="50" y="54" text-anchor="middle"
       fill="white" stroke="none" font-size="24">M</text>
       <text x="50" y="72" text-anchor="middle"
       fill="#facc15" stroke="none" font-size="15">3~</text>`,
      'Convertit l’énergie électrique en énergie mécanique.',
    ],

    [
      'Moteur continu',
      'M',
      'recepteur',
      `<path d="M50 5 V20 M50 80 V95"/>
       <circle cx="50" cy="50" r="30"/>
       <text x="50" y="48" text-anchor="middle"
       fill="white" stroke="none" font-size="23">M</text>
       <path d="M40 60 H60 M40 66 H60"/>`,
      'Moteur alimenté en courant continu.',
    ],

    [
      'Transformateur',
      'T',
      'passif',
      `<path d="M25 5 V20
       C45 20 45 35 25 35
       C45 35 45 50 25 50
       C45 50 45 65 25 65 V95
       M75 5 V20
       C55 20 55 35 75 35
       C55 35 55 50 75 50
       C55 50 55 65 75 65 V95
       M47 20 V80 M53 20 V80"/>`,
      'Modifie le niveau de tension alternative.',
    ],

    [
      'Terre',
      'PE',
      'protection',
      `<path d="M50 5 V45
                M20 45 H80 M30 57 H70
                M40 69 H60"/>`,
      'Représentation d’une liaison à la terre.',
    ],

    [
      'Diode',
      'D',
      'passif',
      `<path d="M50 5 V30
                M30 30 L70 30 L50 65 Z
                M28 65 H72 M50 65 V95"/>`,
      'Conduction principalement dans un sens.',
    ],

    [
      'DEL',
      'LED',
      'recepteur',
      `<path d="M50 5 V30
                M30 30 L70 30 L50 65 Z
                M28 65 H72 M50 65 V95
                M70 35 L85 20 M75 20 H85 V30
                M75 50 L90 35 M80 35 H90 V45"/>`,
      'Diode électroluminescente.',
    ],

    [
      'Source continue',
      'G',
      'source',
      `<path d="M50 5 V25 M50 75 V95"/>
       <circle cx="50" cy="50" r="25"/>
       <path d="M40 40 H60 M50 30 V50
                M40 65 H60"/>`,
      'Source de tension continue.',
    ],

    [
      'Source alternative',
      'G',
      'source',
      `<path d="M50 5 V25 M50 75 V95"/>
       <circle cx="50" cy="50" r="25"/>
       <path d="M32 50 Q41 32 50 50 T68 50"/>`,
      'Source de tension alternative.',
    ],
  ];

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const modules = [
      ['📚', 'Bibliothèque des symboles', bibliotheque],
      ['💡', 'Simple allumage', simple],
      ['💡', 'Double allumage', double],
      ['🔀', 'Va-et-vient', vaEtVient],
      ['🔘', 'Télérupteur', telerupteur],
      ['⚙️', 'Contacteur', contacteur],
      ['🔁', 'Auto-maintien', autoMaintien],
      ['🚀', 'Démarrage direct', direct],
      ['🔄', 'Inversion de rotation', inversion],
      ['⭐', 'Étoile-triangle', etoileTriangle],
      ['📋', 'Repérage électrique', reperage],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>📐 Schémas électriques</h2>

      <p class="description">
        Bibliothèque graphique et simulations
        pédagogiques.
      </p>

      <div class="modules">

        ${modules
          .map(
            ([icone, nom], i) => `

          <button class="module" data-schema="${i}">
            <span class="icone">${icone}</span>
            <h3>${nom}</h3>
          </button>

        `
          )
          .join('')}

      </div>

      <p class="note">
        Les représentations sont des illustrations
        de principe, et non des plans d'exécution.
      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-schema]').forEach((b) => {
      b.onclick = () => modules[Number(b.dataset.schema)][2]();
    });
  }

  /* =================================
     BIBLIOTHEQUE INTERACTIVE
     ================================= */

  function bibliotheque() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Schémas électriques
      </button>

      <h2>📚 Symboles électriques</h2>

      <div class="calculateur">

        <label for="recherche">
          Rechercher un symbole
        </label>

        <input id="recherche"
          type="text"
          placeholder="Exemple : moteur">

        <label for="categorie">
          Catégorie
        </label>

        <select id="categorie">

          <option value="tous">Tous</option>
          <option value="passif">Composants passifs</option>
          <option value="protection">Protection</option>
          <option value="commande">Commande</option>
          <option value="recepteur">Récepteurs</option>
          <option value="source">Sources</option>

        </select>

        <div id="listeSymboles"></div>

        <p class="note">
          Symboles et repères indicatifs.
          Une vérification normative reste nécessaire.
        </p>

      </div>

    `);

    function actualiser() {
      const recherche = get('recherche').value.toLowerCase();

      const categorie = get('categorie').value;

      const liste = symboles.filter(
        (s) =>
          (categorie === 'tous' || s[2] === categorie) &&
          (s[0] + ' ' + s[1] + ' ' + s[4]).toLowerCase().includes(recherche)
      );

      get('listeSymboles').innerHTML = `

        <p>${liste.length} symbole(s)</p>

        <div style="
          display:grid;
          grid-template-columns:
            repeat(auto-fit,minmax(125px,1fr));
          gap:12px;
        ">

          ${liste
            .map(
              (s) => `

            <div style="
              background:#192b44;
              border:1px solid #304a69;
              border-radius:12px;
              padding:12px;
              text-align:center;
            ">

              <svg viewBox="0 0 100 100"
                width="100%"
                fill="none"
                stroke="#ffffff"
                stroke-width="2.5">

                ${s[3]}

              </svg>

              <h3>${s[0]}</h3>

              <p style="color:#facc15">
                ${s[1]}
              </p>

              <small>${s[4]}</small>

            </div>

          `
            )
            .join('')}

        </div>

      `;
    }

    get('retour').onclick = menu;
    get('recherche').oninput = actualiser;
    get('categorie').onchange = actualiser;

    actualiser();
  }

  /* =================================
     OUTILS GRAPHIQUES
     ================================= */

  function ligne(x1, y1, x2, y2, c = '#cbd5e1') {
    return `<line x1="${x1}" y1="${y1}"
      x2="${x2}" y2="${y2}"
      stroke="${c}" stroke-width="3"/>`;
  }

  function texte(x, y, t, c = '#ffffff') {
    return `<text x="${x}" y="${y}"
      fill="${c}" font-size="13"
      text-anchor="middle">${t}</text>`;
  }

  function lampe(x, y, active, nom) {
    return `

      <circle cx="${x}" cy="${y}" r="22"
        fill="${active ? '#facc15' : '#192b44'}"
        stroke="#ffffff" stroke-width="2"/>

      <path d="M${x - 15} ${y - 15}
        L${x + 15} ${y + 15}
        M${x + 15} ${y - 15}
        L${x - 15} ${y + 15}"
        stroke="${active ? '#0b1220' : '#ffffff'}"
        stroke-width="2"/>

      ${texte(x, y + 42, nom)}

    `;
  }

  function bloc(x, y, w, h, t, actif = false) {
    return `

      <rect x="${x}" y="${y}"
        width="${w}" height="${h}" rx="7"
        fill="${actif ? '#166534' : '#192b44'}"
        stroke="#94a3b8" stroke-width="2"/>

      ${texte(x + w / 2, y + h / 2 + 5, t)}

    `;
  }

  function pageSimulation(titre, boutons, note) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Schémas électriques
      </button>

      <h2>${titre}</h2>

      <div class="calculateur">

        <svg id="schema"
          viewBox="0 0 360 260"
          width="100%">
        </svg>

        <div id="commandes">

          ${boutons
            .map(
              ([id, nom]) => `

            <button class="btn calculer" id="${id}">
              ${nom}
            </button>

          `
            )
            .join('')}

        </div>

        <div class="resultat" id="etat"></div>

        <p class="note">${note}</p>

      </div>

    `);

    get('retour').onclick = menu;
  }

  /* =================================
     SIMPLE ALLUMAGE
     ================================= */

  function simple() {
    let actif = false;

    pageSimulation(
      'Simple allumage',
      [['inter', 'Actionner l’interrupteur']],
      'Simulation logique d’un circuit idéal.'
    );

    function actualiser() {
      get('schema').innerHTML = `

        ${texte(180, 20, 'Source idéale')}

        ${ligne(40, 40, 130, 40)}
        ${ligne(200, 40, 310, 40)}
        ${ligne(310, 40, 310, 108)}
        ${ligne(310, 152, 310, 215)}
        ${ligne(310, 215, 40, 215)}

        ${ligne(40, 40, 40, 105)}
        ${ligne(40, 155, 40, 215)}

        <circle cx="40" cy="130" r="25"
          fill="#192b44"
          stroke="#ffffff" stroke-width="2"/>

        ${texte(40, 135, 'U')}

        ${ligne(130, 40, 200, actif ? 40 : 12, '#facc15')}

        <circle cx="130" cy="40" r="4" fill="white"/>
        <circle cx="200" cy="40" r="4" fill="white"/>

        ${texte(165, 75, 'S1')}

        ${lampe(310, 130, actif, 'H1')}

      `;

      get('etat').textContent = actif ? 'Lampe allumée' : 'Lampe éteinte';
    }

    get('inter').onclick = () => {
      actif = !actif;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     DOUBLE ALLUMAGE
     ================================= */

  function double() {
    let a = false;
    let b = false;

    pageSimulation(
      'Double allumage',
      [
        ['s1', 'Interrupteur 1'],
        ['s2', 'Interrupteur 2'],
      ],
      'Deux récepteurs commandés indépendamment.'
    );

    function actualiser() {
      get('schema').innerHTML = `

        ${bloc(125, 10, 110, 35, 'Alimentation')}

        ${ligne(180, 45, 180, 60)}
        ${ligne(90, 60, 270, 60)}
        ${ligne(90, 60, 90, 90)}
        ${ligne(270, 60, 270, 90)}

        ${bloc(45, 90, 90, 40, 'S1', a)}
        ${bloc(225, 90, 90, 40, 'S2', b)}

        ${ligne(90, 130, 90, 163)}
        ${ligne(270, 130, 270, 163)}

        ${lampe(90, 185, a, 'H1')}
        ${lampe(270, 185, b, 'H2')}

      `;

      get('etat').innerHTML =
        'Lampe 1 : ' +
        (a ? 'allumée' : 'éteinte') +
        '<br>Lampe 2 : ' +
        (b ? 'allumée' : 'éteinte');
    }

    get('s1').onclick = () => {
      a = !a;
      actualiser();
    };

    get('s2').onclick = () => {
      b = !b;
      actualiser();
    };

    actualiser();
  }

  /* =================================
     VA-ET-VIENT
     ================================= */

  function vaEtVient() {
    let a = 0;
    let b = 0;

    pageSimulation(
      'Va-et-vient',
      [
        ['s1', 'Actionner S1'],
        ['s2', 'Actionner S2'],
      ],
      'Principe logique de commande depuis deux points.'
    );

    function actualiser() {
      const actif = a === b;

      get('schema').innerHTML = `

        ${texte(180, 20, 'Deux inverseurs')}

        ${ligne(25, 90, 70, 90)}
        ${ligne(120, 50, 240, 50)}
        ${ligne(120, 130, 240, 130)}

        ${ligne(70, 90, 120, a === 0 ? 50 : 130, '#facc15')}
        ${ligne(290, 90, 240, b === 0 ? 50 : 130, '#facc15')}

        ${texte(70, 160, 'S1')}
        ${texte(290, 160, 'S2')}

        ${ligne(290, 90, 330, 90)}
        ${ligne(330, 90, 330, 168)}

        ${lampe(330, 190, actif, 'H1')}

        ${texte(180, 245, actif ? 'Continuité logique' : 'Circuit interrompu')}

      `;

      get('etat').textContent = actif ? 'Lampe allumée' : 'Lampe éteinte';
    }

    get('s1').onclick = () => {
      a = 1 - a;
      actualiser();
    };

    get('s2').onclick = () => {
      b = 1 - b;
      actualiser();
    };

    actualiser();
  }

  /* =================================
     TELERUPTEUR
     ================================= */

  function telerupteur() {
    let actif = false;

    pageSimulation(
      'Télérupteur',
      [
        ['bp1', 'Impulsion BP1'],
        ['bp2', 'Impulsion BP2'],
      ],
      'Chaque impulsion inverse l’état mémorisé.'
    );

    function actualiser() {
      get('schema').innerHTML = `

        ${bloc(20, 25, 130, 40, 'BP1')}
        ${bloc(210, 25, 130, 40, 'BP2')}

        ${ligne(85, 65, 85, 90)}
        ${ligne(275, 65, 275, 90)}
        ${ligne(85, 90, 275, 90)}
        ${ligne(180, 90, 180, 115)}

        ${bloc(105, 115, 150, 45, 'Télérupteur', actif)}

        ${ligne(180, 160, 180, 183)}

        ${lampe(180, 205, actif, 'H1')}

      `;

      get('etat').textContent = actif
        ? 'État mémorisé : 1'
        : 'État mémorisé : 0';
    }

    function impulsion() {
      actif = !actif;

      actualiser();
    }

    get('bp1').onclick = impulsion;
    get('bp2').onclick = impulsion;

    actualiser();
  }

  /* =================================
     CONTACTEUR
     ================================= */

  function contacteur() {
    let actif = false;

    pageSimulation(
      'Principe du contacteur',
      [
        ['marche', 'Exciter la bobine'],
        ['arret', 'Désexciter la bobine'],
      ],
      'Simulation fonctionnelle des contacts principaux.'
    );

    function actualiser() {
      let svg = '';

      [90, 180, 270].forEach((x, i) => {
        svg += `

          ${texte(x, 20, 'L' + (i + 1))}
          ${ligne(x, 30, x, 65)}
          ${ligne(x, 110, x, 145)}

          ${ligne(
            x,
            110,
            actif ? x : x + 23,
            65,
            actif ? '#4ade80' : '#facc15'
          )}

          ${texte(x, 164, 'T' + (i + 1))}

        `;
      });

      svg += bloc(110, 185, 140, 45, 'Bobine KM', actif);

      get('schema').innerHTML = svg;

      get('etat').textContent = actif
        ? 'Bobine excitée : contacts fermés'
        : 'Bobine désexcitée : contacts ouverts';
    }

    get('marche').onclick = () => {
      actif = true;
      actualiser();
    };

    get('arret').onclick = () => {
      actif = false;
      actualiser();
    };

    actualiser();
  }

  /* =================================
     AUTO-MAINTIEN
     ================================= */

  function autoMaintien() {
    let km = false;

    pageSimulation(
      'Auto-maintien',
      [
        ['marche', 'BP Marche'],
        ['arret', 'BP Arrêt'],
        ['defaut', 'Défaut thermique'],
        ['reset', 'Réarmement'],
      ],
      'Modèle logique simplifié, sans raccordement réel.'
    );

    let defaut = false;

    function actualiser() {
      get('schema').innerHTML = `

        ${bloc(20, 15, 145, 45, 'BP Marche')}
        ${bloc(195, 15, 145, 45, 'BP Arrêt')}

        ${ligne(92, 60, 92, 80)}
        ${ligne(267, 60, 267, 80)}
        ${ligne(92, 80, 267, 80)}
        ${ligne(180, 80, 180, 100)}

        ${bloc(100, 100, 160, 45, 'Logique de maintien', km)}

        ${ligne(180, 145, 180, 170)}

        ${bloc(115, 170, 130, 45, 'Bobine KM', km)}

        ${texte(
          180,
          245,
          defaut ? 'Défaut actif' : km ? 'Maintien actif' : 'Maintien inactif',
          defaut ? '#fb7185' : '#4ade80'
        )}

      `;

      get('etat').innerHTML =
        'Contacteur KM : ' +
        (km ? 'ON' : 'OFF') +
        '<br>Protection thermique : ' +
        (defaut ? 'Déclenchée' : 'Disponible');
    }

    get('marche').onclick = () => {
      if (!defaut) km = true;

      actualiser();
    };

    get('arret').onclick = () => {
      km = false;

      actualiser();
    };

    get('defaut').onclick = () => {
      defaut = true;
      km = false;

      actualiser();
    };

    get('reset').onclick = () => {
      defaut = false;
      km = false;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     SIMULATION MOTEUR
     ================================= */

  function dessinMoteur(actif, texteEtat) {
    return `

      ${bloc(110, 10, 140, 40, 'Réseau triphasé')}

      ${ligne(180, 50, 180, 70)}

      ${bloc(110, 70, 140, 40, 'Protection')}

      ${ligne(180, 110, 180, 130)}

      ${bloc(110, 130, 140, 40, 'Commande', actif)}

      ${ligne(180, 170, 180, 190)}

      <circle cx="180" cy="220" r="28"
        fill="${actif ? '#166534' : '#192b44'}"
        stroke="#ffffff" stroke-width="2"/>

      ${texte(180, 217, 'M')}
      ${texte(180, 233, '3~')}

      ${texte(285, 225, texteEtat, actif ? '#4ade80' : '#94a3b8')}

    `;
  }

  /* DEMARRAGE DIRECT */

  function direct() {
    let marche = false;

    pageSimulation(
      'Démarrage direct',
      [
        ['marche', 'Marche'],
        ['arret', 'Arrêt'],
      ],
      'Diagramme fonctionnel simplifié du démarrage.'
    );

    function actualiser() {
      get('schema').innerHTML = dessinMoteur(marche, marche ? 'ON' : 'OFF');

      get('etat').textContent = marche
        ? 'Moteur commandé en marche'
        : 'Moteur arrêté';
    }

    get('marche').onclick = () => {
      marche = true;
      actualiser();
    };

    get('arret').onclick = () => {
      marche = false;
      actualiser();
    };

    actualiser();
  }

  /* INVERSION DE ROTATION */

  function inversion() {
    let sens = 0;

    pageSimulation(
      'Inversion de rotation',
      [
        ['avant', 'Marche avant'],
        ['arriere', 'Marche arrière'],
        ['arret', 'Arrêt'],
      ],
      'Verrouillage logique des deux sens de rotation.'
    );

    function actualiser() {
      get('schema').innerHTML = `

        ${bloc(110, 10, 140, 40, 'Commande')}

        ${ligne(180, 50, 180, 75)}
        ${ligne(85, 75, 275, 75)}
        ${ligne(85, 75, 85, 100)}
        ${ligne(275, 75, 275, 100)}

        ${bloc(15, 100, 140, 45, 'KM1 Avant', sens === 1)}
        ${bloc(205, 100, 140, 45, 'KM2 Arrière', sens === -1)}

        ${ligne(85, 145, 85, 170)}
        ${ligne(275, 145, 275, 170)}
        ${ligne(85, 170, 275, 170)}
        ${ligne(180, 170, 180, 185)}

        <circle cx="180" cy="220" r="30"
          fill="${sens !== 0 ? '#166534' : '#192b44'}"
          stroke="white" stroke-width="2"/>

        ${texte(180, 216, 'M')}
        ${texte(180, 232, '3~')}

      `;

      get('etat').textContent =
        sens === 1
          ? 'Marche avant'
          : sens === -1
          ? 'Marche arrière'
          : 'Moteur arrêté';
    }

    get('avant').onclick = () => {
      if (sens === 0) sens = 1;

      actualiser();
    };

    get('arriere').onclick = () => {
      if (sens === 0) sens = -1;

      actualiser();
    };

    get('arret').onclick = () => {
      sens = 0;

      actualiser();
    };

    actualiser();
  }

  /* ETOILE TRIANGLE */

  function etoileTriangle() {
    let etape = 0;

    pageSimulation(
      'Démarrage étoile-triangle',
      [
        ['marche', 'Démarrer en étoile'],
        ['transition', 'Transition'],
        ['triangle', 'Passer en triangle'],
        ['arret', 'Arrêt'],
      ],
      'Simulation manuelle des états logiques. ' +
        'Aucune temporisation réelle ni étude de compatibilité.'
    );

    function actualiser() {
      get('schema').innerHTML = `

        ${bloc(100, 15, 160, 45, 'KM Ligne', etape > 0)}

        ${ligne(180, 60, 180, 90)}
        ${ligne(85, 90, 275, 90)}
        ${ligne(85, 90, 85, 115)}
        ${ligne(275, 90, 275, 115)}

        ${bloc(15, 115, 140, 45, 'KM Étoile', etape === 1)}
        ${bloc(205, 115, 140, 45, 'KM Triangle', etape === 3)}

        ${ligne(85, 160, 85, 185)}
        ${ligne(275, 160, 275, 185)}
        ${ligne(85, 185, 275, 185)}

        ${texte(
          180,
          220,
          ['ARRÊT', 'ÉTOILE', 'TRANSITION', 'TRIANGLE'][etape],
          '#facc15'
        )}

      `;

      get('etat').textContent = [
        'Arrêt',
        'Phase étoile',
        'Transition : étoile et triangle ouverts',
        'Phase triangle',
      ][etape];
    }

    get('marche').onclick = () => {
      if (etape === 0) etape = 1;

      actualiser();
    };

    get('transition').onclick = () => {
      if (etape === 1) etape = 2;

      actualiser();
    };

    get('triangle').onclick = () => {
      if (etape === 2) etape = 3;

      actualiser();
    };

    get('arret').onclick = () => {
      etape = 0;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     REPERAGE ELECTRIQUE
     ================================= */

  function reperage() {
    const reperes = [
      ['QF', 'Disjoncteur'],
      ['F', 'Fusible / protection'],
      ['KM', 'Contacteur'],
      ['KA', 'Relais auxiliaire'],
      ['KT', 'Relais temporisé'],
      ['S', 'Organe de commande'],
      ['H', 'Signalisation'],
      ['M', 'Moteur'],
      ['T', 'Transformateur'],
      ['R', 'Résistance'],
      ['C', 'Condensateur'],
      ['L', 'Bobine'],
      ['X', 'Bornier'],
      ['PE', 'Conducteur de protection'],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Schémas électriques
      </button>

      <h2>📋 Repérage électrique</h2>

      <div class="calculateur">

        ${reperes
          .map(
            ([r, n]) => `

          <div style="
            display:flex;
            align-items:center;
            gap:20px;
            padding:14px;
            border-bottom:1px solid #304a69;
          ">

            <strong style="
              min-width:55px;
              color:#facc15;
            ">${r}</strong>

            <span>${n}</span>

          </div>

        `
          )
          .join('')}

        <p class="note">
          Exemples de repérages couramment rencontrés
          en formation. Les conventions peuvent varier
          selon le référentiel et le dossier technique.
        </p>

      </div>

    `);

    get('retour').onclick = menu;
  }

  menu();
}
