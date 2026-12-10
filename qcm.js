export function ouvrirQCM(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const cle = 'electrotech-pro-qcm-v1';

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumFractionDigits: 3,
    });

  const themes = [
    'Fondamentaux de l’électricité',
    'Courant continu',
    'Courant alternatif',
    'Monophasé et triphasé',
    'Machines électriques',
    'Dimensionnement et protections',
    'Automatismes industriels',
    'Énergies renouvelables',
    'Normes et sécurité',
    'Maintenance électrique',
  ];

  const niveaux = ['CAP', 'Bac Pro', 'BTS'];

  let banque = [];
  let historique = [];
  let session = null;
  let minuterie = null;

  try {
    const h = JSON.parse(localStorage.getItem(cle) || '[]');

    historique = Array.isArray(h) ? h : [];
  } catch (e) {
    historique = [];
  }

  /* =================================
     OUTILS COMMUNS
     ================================= */

  function melanger(liste) {
    const a = [...liste];

    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [a[i], a[j]] = [a[j], a[i]];
    }

    return a;
  }

  function sauvegarder() {
    try {
      localStorage.setItem(cle, JSON.stringify(historique));

      return true;
    } catch (e) {
      return false;
    }
  }

  function arreterTemps() {
    if (minuterie !== null) {
      clearInterval(minuterie);

      minuterie = null;
    }
  }

  function bouton(id, texte) {
    return `
      <button class="btn calculer" id="${id}">
        ${texte}
      </button>
    `;
  }

  function page(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← QCM et exercices
      </button>

      <h2>${titre}</h2>

      <div class="calculateur">

        ${contenu}

      </div>

    `);

    get('retour').onclick = menu;
  }

  /* =================================
     CREATION DES QUESTIONS
     ================================= */

  function ajouter(t, n, q, choix, explication) {
    banque.push({
      id: banque.length,
      theme: t,
      niveau: n,
      question: q,
      choix: choix,
      bonne: choix[0],
      explication: explication,
      numerique: false,
    });
  }

  function nombre(t, n, q, resultat, unite, explication) {
    const bonne = fmt(resultat) + ' ' + unite;

    const valeurs = [resultat, resultat * 2, resultat / 2, resultat * 1.5];

    banque.push({
      id: banque.length,
      theme: t,
      niveau: n,
      question: q,
      choix: valeurs.map((v) => fmt(v) + ' ' + unite),
      bonne: bonne,
      resultat: resultat,
      unite: unite,
      explication: explication,
      numerique: true,
    });
  }

  /* =================================
     THEME 1 : FONDAMENTAUX
     ================================= */

  [
    [
      'Quelle est l’unité de tension ?',
      ['Volt', 'Ampère', 'Ohm', 'Watt'],
      'La tension U s’exprime en volts.',
    ],

    [
      'Quelle est l’unité du courant ?',
      ['Ampère', 'Volt', 'Joule', 'Hertz'],
      'Le courant I s’exprime en ampères.',
    ],

    [
      'Quelle est l’unité de résistance ?',
      ['Ohm', 'Watt', 'Farad', 'Henry'],
      'La résistance R s’exprime en ohms.',
    ],

    [
      'Quelle grandeur s’exprime en watts ?',
      ['Puissance active', 'Tension', 'Courant', 'Énergie'],
      'Le watt est une unité de puissance.',
    ],

    [
      'Quelle est une unité d’énergie ?',
      ['Joule', 'Ampère', 'Volt', 'Ohm'],
      'Le joule est une unité d’énergie.',
    ],

    [
      'Quelle est la loi d’Ohm ?',
      ['U = R × I', 'U = R / I', 'U = I / R', 'U = R + I'],
      'Pour un conducteur ohmique : U = RI.',
    ],

    [
      'Combien vaut 1 kW ?',
      ['1 000 W', '100 W', '10 W', '10 000 W'],
      'Le préfixe kilo représente 1 000.',
    ],

    [
      'Combien vaut 1 A ?',
      ['1 000 mA', '100 mA', '10 mA', '0,001 mA'],
      'Un milliampère vaut 0,001 A.',
    ],

    [
      'Quelle grandeur représente un débit de charges ?',
      ['Courant', 'Résistance', 'Puissance', 'Fréquence'],
      'Le courant représente un débit de charges électriques.',
    ],

    [
      'Combien de joules contient 1 Wh ?',
      ['3 600 J', '60 J', '1 000 J', '36 J'],
      '1 Wh = 1 W × 3 600 s.',
    ],
  ].forEach((d) => ajouter(0, 0, ...d));

  for (let k = 1; k <= 10; k++) {
    const u = 12 * k;
    const r = 6;

    nombre(
      0,
      0,
      `Une résistance de ${r} Ω reçoit ${u} V. Calculer I.`,
      u / r,
      'A',
      `I = U / R = ${u} / ${r} = ${fmt(u / r)} A.`
    );
  }

  /* =================================
     THEME 2 : COURANT CONTINU
     ================================= */

  [
    [
      'Dans un circuit série, quelle grandeur est commune ?',
      ['Courant', 'Tension', 'Résistance', 'Puissance'],
      'Le même courant traverse les composants en série.',
    ],

    [
      'Dans un circuit parallèle, quelle grandeur est commune ?',
      ['Tension', 'Courant', 'Puissance', 'Résistance'],
      'Les branches sont soumises à la même tension.',
    ],

    [
      'Que dit la loi des nœuds ?',
      [
        'La somme algébrique des courants est nulle',
        'Toutes les tensions sont nulles',
        'Toutes les résistances sont égales',
        'Le courant est toujours constant',
      ],
      'La loi des nœuds traduit la conservation des charges.',
    ],

    [
      'Quelle est la formule de l’effet Joule ?',
      ['P = R × I²', 'P = R × I', 'P = I / R', 'P = R / I²'],
      'La puissance thermique dissipée vaut RI².',
    ],

    [
      'Deux résistances identiques en parallèle donnent :',
      [
        'La moitié de leur valeur',
        'Le double',
        'La même valeur',
        'Une résistance infinie',
      ],
      'Pour deux résistances R identiques : Req = R/2.',
    ],

    [
      'Deux résistances identiques en série donnent :',
      [
        'Le double de leur valeur',
        'La moitié',
        'Une valeur nulle',
        'La même valeur',
      ],
      'Les résistances en série s’additionnent.',
    ],

    [
      'Quelle est la puissance en continu permanent ?',
      ['P = U × I', 'P = U / I', 'P = U + I', 'P = R / I'],
      'La puissance électrique vaut UI.',
    ],

    [
      'Quelle grandeur s’additionne en série ?',
      ['Les tensions', 'Les courants', 'Les fréquences', 'Les rendements'],
      'La loi des mailles permet d’additionner les tensions orientées.',
    ],

    [
      'Que représente un circuit ouvert idéal ?',
      [
        'Un courant nul',
        'Une résistance nulle',
        'Une puissance infinie',
        'Une tension toujours nulle',
      ],
      'Un circuit ouvert ne laisse pas circuler de courant.',
    ],

    [
      'Quelle est la formule de deux résistances en parallèle ?',
      ['R1 × R2 / (R1 + R2)', 'R1 + R2', 'R1 × R2', 'R1 − R2'],
      'La formule provient de l’addition des conductances.',
    ],
  ].forEach((d, i) => ajouter(1, i < 5 ? 0 : 1, ...d));

  for (let k = 1; k <= 10; k++) {
    const r1 = 10 * k;
    const r2 = 20 * k;

    nombre(
      1,
      1,
      `Calculer la résistance équivalente de ${r1} Ω et ${r2} Ω en parallèle.`,
      (r1 * r2) / (r1 + r2),
      'Ω',
      `Req = (${r1} × ${r2}) / (${r1} + ${r2}) = ${fmt(
        (r1 * r2) / (r1 + r2)
      )} Ω.`
    );
  }

  /* =================================
     THEME 3 : COURANT ALTERNATIF
     ================================= */

  [
    [
      'Quelle est l’unité de fréquence ?',
      ['Hertz', 'Volt', 'Watt', 'Tesla'],
      'La fréquence s’exprime en hertz.',
    ],

    [
      'Quelle est la relation entre période et fréquence ?',
      ['T = 1 / f', 'T = f', 'T = 2 × f', 'T = f²'],
      'La période est l’inverse de la fréquence.',
    ],

    [
      'Quelle est la valeur efficace d’une sinusoïde ?',
      ['Umax / √2', 'Umax × 2', 'Umax / 2', 'Umax × √3'],
      'La valeur efficace sinusoïdale vaut Umax/√2.',
    ],

    [
      'Dans une résistance idéale, tension et courant sont :',
      ['En phase', 'En opposition', 'Décalés de 90°', 'Décalés de 120°'],
      'Une résistance idéale ne crée pas de déphasage.',
    ],

    [
      'Dans une inductance idéale, le courant est :',
      [
        'En retard sur la tension',
        'En avance sur la tension',
        'Toujours nul',
        'En phase',
      ],
      'Le courant est en retard de 90°.',
    ],

    [
      'Dans un condensateur idéal, le courant est :',
      [
        'En avance sur la tension',
        'En retard',
        'Toujours nul',
        'En opposition',
      ],
      'Le courant est en avance de 90°.',
    ],

    [
      'Quelle est la réactance inductive ?',
      ['2πfL', '1/(2πfL)', 'L/f', 'f/L'],
      'XL = ωL avec ω = 2πf.',
    ],

    [
      'Quelle est la réactance capacitive ?',
      ['1/(2πfC)', '2πfC', 'fC', 'C/f'],
      'XC = 1/(ωC).',
    ],

    [
      'À la résonance d’un RLC série idéal :',
      ['XL = XC', 'R = 0 obligatoirement', 'f = 0', 'XL = 0 obligatoirement'],
      'Les réactances se compensent.',
    ],

    [
      'Quelle est la pulsation électrique ?',
      ['ω = 2πf', 'ω = f/2π', 'ω = 1/f', 'ω = f²'],
      'La pulsation s’exprime en rad/s.',
    ],
  ].forEach((d, i) => ajouter(2, i < 4 ? 0 : i < 8 ? 1 : 2, ...d));

  for (let k = 1; k <= 10; k++) {
    const f = 10 * k;

    nombre(
      2,
      1,
      `Calculer la période en ms d’une tension de ${f} Hz.`,
      1000 / f,
      'ms',
      `T = 1/f = 1000/${f} ms = ${fmt(1000 / f)} ms.`
    );
  }

  /* =================================
     THEME 4 : MONOPHASE ET TRIPHASE
     ================================= */

  [
    [
      'Quelle est l’unité de puissance apparente ?',
      ['VA', 'W', 'var', 'Wh'],
      'La puissance apparente s’exprime en voltampères.',
    ],

    [
      'Quelle est l’unité de puissance réactive ?',
      ['var', 'VA', 'W', 'J'],
      'La puissance réactive s’exprime en vars.',
    ],

    [
      'Quel est le déphasage entre phases équilibrées ?',
      ['120°', '90°', '180°', '45°'],
      'Les trois tensions simples sont décalées de 120°.',
    ],

    [
      'Quelle est la puissance active monophasée sinusoïdale ?',
      ['UI cos φ', 'UI sin φ', '√3 UI', 'U/I'],
      'P = UI cos φ.',
    ],

    [
      'Quelle est la puissance active triphasée équilibrée ?',
      ['√3 UI cos φ', 'UI cos φ', '3 UI sin φ', 'UI/√3'],
      'U est composée et I est le courant de ligne.',
    ],

    [
      'En étoile équilibrée, la tension de phase vaut :',
      ['Uligne/√3', 'Uligne × √3', 'Uligne × 3', 'Uligne/2'],
      'La tension simple vaut la tension composée divisée par √3.',
    ],

    [
      'En triangle, la tension de phase vaut :',
      ['Uligne', 'Uligne/√3', 'Uligne/3', 'Uligne × √3'],
      'Chaque branche est soumise à une tension composée.',
    ],

    [
      'Quel est le facteur de puissance sinusoïdal ?',
      ['P/S', 'S/P', 'Q/P', 'P×S'],
      'Le facteur de puissance vaut P/S.',
    ],

    [
      'Quelle relation lie P, Q et S en régime sinusoïdal ?',
      ['S² = P² + Q²', 'S = P + Q', 'S = P − Q', 'S = P × Q'],
      'Le triangle des puissances suit le théorème de Pythagore.',
    ],

    [
      'Une charge inductive réceptrice présente généralement :',
      ['Q positive', 'Q toujours nulle', 'P négative', 'S négative'],
      'Avec la convention récepteur, une charge inductive absorbe une puissance réactive positive.',
    ],
  ].forEach((d, i) => ajouter(3, i < 3 ? 0 : i < 8 ? 1 : 2, ...d));

  for (let k = 1; k <= 10; k++) {
    const i = 2 * k;
    const p = Math.sqrt(3) * 400 * i * 0.8;

    nombre(
      3,
      2,
      `Calculer P en kW pour un récepteur triphasé équilibré de 400 V, ${i} A et cos φ = 0,8.`,
      p / 1000,
      'kW',
      `P = √3 × 400 × ${i} × 0,8 = ${fmt(p / 1000)} kW.`
    );
  }

  /* =================================
     THEME 5 : MACHINES ELECTRIQUES
     ================================= */

  [
    [
      'Quelle partie du moteur est fixe ?',
      ['Stator', 'Rotor', 'Arbre', 'Collecteur tournant'],
      'Le stator constitue la partie fixe.',
    ],

    [
      'Quelle partie tourne ?',
      ['Rotor', 'Stator', 'Carcasse', 'Bornier'],
      'Le rotor constitue la partie tournante.',
    ],

    [
      'Quelle est la fonction d’un moteur ?',
      [
        'Conversion électrique vers mécanique',
        'Conversion thermique vers chimique',
        'Stockage électrique',
        'Mesure du courant',
      ],
      'Le moteur convertit l’énergie électrique en énergie mécanique.',
    ],

    [
      'Quel est le rôle d’un alternateur ?',
      [
        'Produire une énergie électrique alternative',
        'Mesurer une résistance',
        'Stocker de l’énergie',
        'Protéger contre les surcharges',
      ],
      'L’alternateur convertit une énergie mécanique en énergie électrique alternative.',
    ],

    [
      'Quelle est l’unité du couple ?',
      ['N·m', 'W', 'tr/min', 'Pa'],
      'Le couple mécanique s’exprime en newtons-mètres.',
    ],

    [
      'Quelle est la vitesse de synchronisme avec p pôles ?',
      ['120f/p', '60f/p', 'p/120f', '120p/f'],
      'ns = 120f/p lorsque p est le nombre total de pôles.',
    ],

    [
      'En fonctionnement moteur asynchrone classique :',
      [
        'n est inférieure à ns',
        'n est toujours égale à ns',
        'n est toujours nulle',
        'n est supérieure à ns',
      ],
      'Le moteur asynchrone nécessite un glissement en régime moteur.',
    ],

    [
      'Quel est le rendement d’un moteur ?',
      ['Pu/Pa', 'Pa/Pu', 'Pu×Pa', 'Pa−Pu'],
      'Le rendement vaut la puissance utile divisée par la puissance absorbée.',
    ],

    [
      'Dans un transformateur idéal :',
      ['U2/U1 = N2/N1', 'U2/U1 = N1/N2', 'U2 = U1 obligatoirement', 'f2 = 2f1'],
      'Le rapport des tensions correspond au rapport des nombres de spires.',
    ],

    [
      'Quelle est la puissance mécanique ?',
      ['P = C × ω', 'P = C / ω', 'P = ω / C', 'P = C + ω'],
      'La puissance mécanique est le produit du couple et de la vitesse angulaire.',
    ],
  ].forEach((d, i) => ajouter(4, i < 5 ? 0 : i < 8 ? 1 : 2, ...d));

  for (let k = 1; k <= 10; k++) {
    const ns = 1500;
    const n = 1500 - 15 * k;
    const g = ((ns - n) / ns) * 100;

    nombre(
      4,
      1,
      `Un moteur possède une vitesse synchrone de 1500 tr/min et tourne à ${n} tr/min. Calculer le glissement.`,
      g,
      '%',
      `g = (1500 − ${n}) / 1500 × 100 = ${fmt(g)} %.`
    );
  }

  /* =================================
     THEME 6 : DIMENSIONNEMENT
     ================================= */

  [
    [
      'Que représente Ib ?',
      ['Courant d’emploi', 'Tension nominale', 'Puissance utile', 'Fréquence'],
      'Ib représente le courant prévu en service normal.',
    ],

    [
      'Que représente Iz ?',
      [
        'Courant admissible de la canalisation',
        'Courant de court-circuit',
        'Courant différentiel',
        'Courant rotorique',
      ],
      'Iz dépend des caractéristiques et conditions de pose.',
    ],

    [
      'Que représente In pour une protection ?',
      [
        'Courant assigné',
        'Résistance interne',
        'Tension simple',
        'Énergie consommée',
      ],
      'In représente le courant assigné dans le contexte considéré.',
    ],

    [
      'Quelle relation usuelle concerne les surcharges ?',
      ['Ib ≤ In ≤ Iz', 'Iz ≤ In ≤ Ib', 'In = 0', 'Ib ≥ Iz systématiquement'],
      'Cette relation participe à la coordination de surcharge.',
    ],

    [
      'Quel appareil peut protéger contre les surintensités ?',
      [
        'Disjoncteur adapté',
        'Interrupteur simple',
        'Voltmètre',
        'Contact auxiliaire',
      ],
      'Le disjoncteur doit être choisi selon ses caractéristiques.',
    ],

    [
      'Le pouvoir de coupure concerne :',
      [
        'La capacité à interrompre un courant de défaut',
        'Le rendement du moteur',
        'La fréquence du réseau',
        'La tension d’une batterie',
      ],
      'Le pouvoir de coupure doit être adapté au courant de défaut présumé.',
    ],

    [
      'La résistance d’un conducteur dépend notamment :',
      [
        'De sa longueur et de sa section',
        'Uniquement de sa couleur',
        'Uniquement de la fréquence',
        'Uniquement du courant',
      ],
      'R = ρL/S dans le modèle homogène.',
    ],

    [
      'À matériau et longueur constants, augmenter la section :',
      [
        'Diminue la résistance',
        'Augmente la résistance',
        'Ne change rien',
        'Annule toujours le courant',
      ],
      'La résistance est inversement proportionnelle à la section.',
    ],

    [
      'Un DDR surveille principalement :',
      [
        'La somme des courants actifs',
        'La vitesse du moteur',
        'La température extérieure',
        'La fréquence rotorique',
      ],
      'Le dispositif différentiel détecte un courant résiduel.',
    ],

    [
      'Que signifie la sélectivité des protections ?',
      [
        'Limiter la coupure à la partie concernée',
        'Couper systématiquement toute l’installation',
        'Supprimer les protections',
        'Augmenter la puissance disponible',
      ],
      'La sélectivité dépend de la coordination des appareils.',
    ],
  ].forEach((d, i) => ajouter(5, i < 3 ? 0 : i < 8 ? 1 : 2, ...d));

  for (let k = 1; k <= 10; k++) {
    const l = 10 * k;
    const r = (0.0225 * l) / 2.5;

    nombre(
      5,
      2,
      `Calculer la résistance théorique d’un conducteur de ${l} m, de section 2,5 mm² et de résistivité 0,0225 Ω·mm²/m.`,
      r,
      'Ω',
      `R = 0,0225 × ${l} / 2,5 = ${fmt(
        r
      )} Ω. Ce calcul ne valide pas le dimensionnement réel.`
    );
  }

  /* =================================
     THEME 7 : AUTOMATISMES
     ================================= */

  [
    [
      'Que signifie API ?',
      [
        'Automate programmable industriel',
        'Appareil de puissance isolé',
        'Alimentation permanente interne',
        'Ampèremètre programmable intégré',
      ],
      'Un API exécute un programme de commande.',
    ],

    [
      'Quel composant fournit une information ?',
      ['Capteur', 'Moteur', 'Vérin', 'Résistance chauffante'],
      'Le capteur renseigne la partie commande.',
    ],

    [
      'Quel composant réalise une action physique ?',
      ['Actionneur', 'Capteur', 'Variable logique', 'Temporisation'],
      'Un actionneur agit sur le procédé.',
    ],

    [
      'Quelle fonction impose deux conditions vraies ?',
      ['ET', 'OU', 'NON', 'XOR'],
      'ET = 1 uniquement si les deux entrées valent 1.',
    ],

    [
      'Quelle fonction inverse une entrée ?',
      ['NON', 'ET', 'OU', 'XOR'],
      'NON réalise la complémentation logique.',
    ],

    [
      'Quelle fonction vaut 1 si les entrées sont différentes ?',
      ['XOR', 'ET', 'NON', 'NOR'],
      'XOR représente le OU exclusif.',
    ],

    [
      'Quel langage utilise des contacts et bobines logiques ?',
      ['LADDER', 'HTML', 'CSS', 'SQL'],
      'LADDER est un langage graphique d’automatisme.',
    ],

    [
      'Que décrit le GRAFCET ?',
      [
        'Un comportement séquentiel',
        'La résistance d’un câble',
        'Une puissance réactive',
        'Une isolation thermique',
      ],
      'Il décrit des étapes et transitions.',
    ],

    [
      'Que réalise un temporisateur TON ?',
      [
        'Un retard à l’enclenchement',
        'Un comptage descendant',
        'Une mesure de tension',
        'Une inversion mécanique',
      ],
      'La sortie TON devient vraie après la durée prévue si la condition persiste.',
    ],

    [
      'Que réalise un compteur CTU ?',
      [
        'Un comptage croissant',
        'Un comptage décroissant uniquement',
        'Une conversion AC/DC',
        'Une mesure de résistance',
      ],
      'CTU incrémente sa valeur sur les événements définis.',
    ],
  ].forEach((d, i) => ajouter(6, i < 5 ? 0 : 1, ...d));

  for (let k = 1; k <= 10; k++) {
    nombre(
      6,
      1,
      `Un compteur CTU virtuel part de ${k} et reçoit ${
        k + 3
      } impulsions comptées, sans remise à zéro. Quelle est sa valeur ?`,
      2 * k + 3,
      '',
      `Valeur finale = ${k} + ${k + 3} = ${2 * k + 3}.`
    );
  }

  /* =================================
     THEME 8 : ENERGIES RENOUVELABLES
     ================================= */

  [
    [
      'Que convertit un panneau photovoltaïque ?',
      [
        'Le rayonnement solaire en électricité',
        'Le vent en chaleur',
        'La chaleur en vent',
        'Le courant en lumière uniquement',
      ],
      'Les cellules photovoltaïques convertissent une partie du rayonnement solaire.',
    ],

    [
      'Que signifie Wc ?',
      ['Watt-crête', 'Watt continu', 'Watt capacitif', 'Watt consommé'],
      'Le watt-crête exprime une puissance dans des conditions de référence.',
    ],

    [
      'Quelle est la fonction d’un onduleur ?',
      [
        'Conversion DC/AC',
        'Conversion AC/DC uniquement',
        'Mesure de résistance',
        'Stockage chimique',
      ],
      'Un onduleur convertit une alimentation continue en alternative.',
    ],

    [
      'Quelle grandeur caractérise la capacité d’une batterie ?',
      ['Ah', 'Hz', 'Ω', 'var'],
      'La capacité électrique d’une batterie est couramment exprimée en ampères-heures.',
    ],

    [
      'Quelle énergie utilise une éolienne ?',
      [
        'Énergie cinétique du vent',
        'Énergie nucléaire',
        'Énergie chimique du charbon',
        'Énergie géothermique uniquement',
      ],
      'L’éolienne capte une partie de l’énergie cinétique du vent.',
    ],

    [
      'Dans une association PV idéale en série :',
      [
        'Les tensions s’additionnent',
        'Les courants s’additionnent',
        'La puissance devient nulle',
        'La tension est toujours divisée par deux',
      ],
      'Les modules identiques en série additionnent leurs tensions.',
    ],

    [
      'Dans une association PV idéale en parallèle :',
      [
        'Les courants s’additionnent',
        'Les tensions s’additionnent',
        'Le courant devient nul',
        'La tension double toujours',
      ],
      'Les branches identiques en parallèle additionnent leurs courants.',
    ],

    [
      'Que recherche un régulateur MPPT ?',
      [
        'Le point de puissance maximale',
        'Le courant nul',
        'La tension alternative maximale',
        'La fréquence du réseau',
      ],
      'Le MPPT optimise le point de fonctionnement photovoltaïque.',
    ],

    [
      'Dans le modèle éolien, la puissance du vent varie avec :',
      [
        'Le cube de la vitesse',
        'La moitié de la vitesse',
        'L’inverse de la vitesse',
        'La vitesse au carré uniquement',
      ],
      'Pvent = ½ρAv³.',
    ],

    [
      'Que représente l’autoconsommation ?',
      [
        'L’utilisation locale de l’énergie produite',
        'La totalité de l’énergie importée',
        'La puissance nominale du réseau',
        'Le courant de court-circuit',
      ],
      'L’autoconsommation concerne l’énergie produite et utilisée localement.',
    ],
  ].forEach((d, i) => ajouter(7, i < 5 ? 0 : i < 8 ? 1 : 2, ...d));

  for (let k = 1; k <= 10; k++) {
    const p = k * 0.5;
    const e = p * 4 * 0.8;

    nombre(
      7,
      1,
      `Une installation de ${fmt(
        p
      )} kWc reçoit 4 h de soleil équivalentes avec PR = 80 %. Calculer la production journalière estimée.`,
      e,
      'kWh',
      `E = ${fmt(p)} × 4 × 0,8 = ${fmt(e)} kWh.`
    );
  }

  /* =================================
     THEME 9 : NORMES ET SECURITE
     ================================= */

  [
    [
      'Que signifie électrocution ?',
      [
        'Électrisation mortelle',
        'Simple échauffement',
        'Surcharge moteur',
        'Défaut mécanique',
      ],
      'Une électrocution est une électrisation entraînant le décès.',
    ],

    [
      'Qui délivre l’habilitation électrique ?',
      [
        'L’employeur',
        'Le multimètre',
        'Le fournisseur d’énergie',
        'Le fabricant du moteur',
      ],
      'L’employeur délivre l’habilitation dans un périmètre défini.',
    ],

    [
      'Que signifie EPI ?',
      [
        'Équipement de protection individuelle',
        'Énergie de puissance industrielle',
        'Équipement de production interne',
        'Entrée programmable isolée',
      ],
      'Les EPI participent à la protection individuelle.',
    ],

    [
      'Que signifie EPC ?',
      [
        'Équipement de protection collective',
        'Énergie électrique continue',
        'Entrée de puissance commandée',
        'Équipement de production capacitive',
      ],
      'Les EPC participent à la protection collective.',
    ],

    [
      'Que signifie VAT ?',
      [
        'Vérification d’absence de tension',
        'Variation automatique de température',
        'Valeur alternative totale',
        'Vitesse admissible théorique',
      ],
      'La VAT relève de procédures de sécurité définies.',
    ],

    [
      'Quel est le domaine général de la NF C 15-100 ?',
      [
        'Installations électriques basse tension',
        'Mécanique automobile',
        'Programmation informatique',
        'Construction aéronautique',
      ],
      'La série NF C 15-100 concerne les installations électriques BT.',
    ],

    [
      'Quel est le domaine général de la NF C 18-510 ?',
      [
        'Prévention du risque électrique lors des opérations',
        'Calcul mécanique des roulements',
        'Production photovoltaïque uniquement',
        'Réseaux informatiques',
      ],
      'Ce référentiel traite de la prévention du risque électrique.',
    ],

    [
      'Que caractérise le premier chiffre IP ?',
      [
        'La protection contre l’accès et les corps solides',
        'Le rendement énergétique',
        'La puissance du moteur',
        'La fréquence admissible',
      ],
      'Le premier chiffre concerne notamment l’accès et les corps solides.',
    ],

    [
      'Que caractérise le second chiffre IP ?',
      [
        'La protection contre l’eau',
        'Le couple mécanique',
        'La vitesse du moteur',
        'La capacité de batterie',
      ],
      'Le second chiffre concerne la pénétration de l’eau.',
    ],

    [
      'Que caractérise l’indice IK ?',
      [
        'La résistance aux chocs mécaniques',
        'La consommation énergétique',
        'La tension de commande',
        'La puissance réactive',
      ],
      'IK caractérise la protection de l’enveloppe contre les chocs mécaniques.',
    ],

    [
      'Quel principe caractérise la classe II ?',
      [
        'Isolation double ou renforcée',
        'Absence totale d’isolation',
        'Moteur triphasé',
        'Alimentation par batterie obligatoire',
      ],
      'La classe II repose sur une isolation double ou renforcée.',
    ],

    [
      'Que désigne PE ?',
      [
        'Conducteur de protection',
        'Puissance éolienne',
        'Période électrique',
        'Courant de phase',
      ],
      'PE désigne le conducteur de protection.',
    ],

    [
      'Que signifie le premier T du régime TT ?',
      [
        'Un point de la source relié à la terre',
        'Une source toujours isolée',
        'Un moteur thermique',
        'Un réseau sans protection',
      ],
      'Le premier T indique une liaison directe à la terre d’un point de la source.',
    ],

    [
      'Quel équipement surveille l’isolement dans les configurations IT concernées ?',
      [
        'Contrôleur permanent d’isolement',
        'Compteur horaire',
        'Relais de vitesse',
        'Wattmètre',
      ],
      'Le CPI surveille l’état de l’isolement.',
    ],

    [
      'Une formation seule constitue-t-elle une habilitation ?',
      [
        'Non',
        'Oui dans tous les cas',
        'Oui après une heure',
        'Oui si le matériel est neuf',
      ],
      'La formation ne remplace pas le titre délivré par l’employeur.',
    ],

    [
      'Face à un matériel présentant un danger apparent :',
      [
        'Éviter l’exposition et signaler le danger',
        'Poursuivre sans contrôle',
        'Ignorer la situation',
        'Considérer automatiquement le matériel conforme',
      ],
      'La prévention impose de ne pas s’exposer et de signaler la situation.',
    ],

    [
      'Quel risque est associé à un arc électrique ?',
      [
        'Brûlures graves',
        'Uniquement une baisse de rendement',
        'Aucun risque thermique',
        'Seulement du bruit',
      ],
      'Un arc peut provoquer de graves brûlures et projections.',
    ],

    [
      'La couleur d’un pictogramme d’obligation est généralement :',
      ['Bleue', 'Verte', 'Jaune', 'Noire uniquement'],
      'Les panneaux d’obligation utilisent généralement le bleu.',
    ],

    [
      'La couleur des panneaux de secours est généralement :',
      ['Verte', 'Rouge uniquement', 'Bleue', 'Orange'],
      'Les panneaux de secours utilisent généralement le vert.',
    ],

    [
      'Quel numéro correspond aux urgences européennes ?',
      ['112', '1000', '1234', '9999'],
      'Le 112 est le numéro européen d’urgence.',
    ],
  ].forEach((d, i) => ajouter(8, i < 7 ? 0 : i < 15 ? 1 : 2, ...d));

  /* =================================
     THEME 10 : MAINTENANCE
     ================================= */

  [
    [
      'Quand intervient la maintenance corrective ?',
      [
        'Après une défaillance',
        'Uniquement avant fabrication',
        'Avant toute utilisation obligatoirement',
        'Jamais après une panne',
      ],
      'Elle vise le rétablissement de la fonction requise.',
    ],

    [
      'Quel est l’objectif de la maintenance préventive ?',
      [
        'Réduire la probabilité de défaillance',
        'Augmenter les pannes',
        'Supprimer la documentation',
        'Augmenter les arrêts inutiles',
      ],
      'La prévention vise à limiter les défaillances.',
    ],

    [
      'La maintenance prédictive utilise notamment :',
      [
        'Les tendances mesurées',
        'Uniquement la couleur du matériel',
        'Uniquement le prix',
        'Aucune information',
      ],
      'Les tendances peuvent contribuer à anticiper les défaillances.',
    ],

    [
      'Quel appareil mesure une tension ?',
      ['Voltmètre', 'Ohmmètre', 'Tachymètre', 'Thermomètre'],
      'Le voltmètre mesure une différence de potentiel.',
    ],

    [
      'Quel appareil caractérise une résistance d’isolement ?',
      ['Mégohmmètre', 'Tachymètre', 'Wattmètre', 'Fréquencemètre'],
      'Le mégohmmètre permet une mesure d’isolement dans des conditions définies.',
    ],

    [
      'Que représente le MTBF ?',
      [
        'Temps moyen entre défaillances',
        'Temps maximal de fabrication',
        'Tension moyenne',
        'Puissance maximale',
      ],
      'Le MTBF caractérise la fiabilité des systèmes réparables.',
    ],

    [
      'Que représente le MTTR ?',
      [
        'Temps moyen de réparation',
        'Courant thermique',
        'Tension nominale',
        'Vitesse de rotation',
      ],
      'Le MTTR caractérise ici le temps moyen de réparation.',
    ],

    [
      'Que signifie AMDEC ?',
      [
        'Analyse des modes de défaillance, de leurs effets et de leur criticité',
        'Analyse mécanique des câbles',
        'Automate de mesure électrique',
        'Appareil de maintenance continue',
      ],
      'L’AMDEC étudie les défaillances et leurs conséquences.',
    ],

    [
      'Une hypothèse de diagnostic est-elle une cause confirmée ?',
      ['Non', 'Toujours', 'Uniquement le matin', 'Uniquement avec un moteur'],
      'Une hypothèse doit être confrontée aux observations.',
    ],

    [
      'Quelle formule pédagogique calcule une criticité AMDEC ?',
      ['G × F × D', 'G + F uniquement', 'G / F', 'D − G'],
      'Le produit gravité × fréquence × non-détection est une méthode possible.',
    ],
  ].forEach((d, i) => ajouter(9, i < 5 ? 0 : 1, ...d));

  for (let k = 1; k <= 10; k++) {
    const tf = k * 200;
    const n = 5;

    nombre(
      9,
      2,
      `Une machine cumule ${tf} heures de fonctionnement pour ${n} défaillances réparées. Estimer son MTBF.`,
      tf / n,
      'h',
      `MTBF = ${tf} / ${n} = ${fmt(tf / n)} h.`
    );
  }

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    arreterTemps();

    session = null;

    const modules = [
      ['🎯', 'Mode entraînement', () => configuration('entrainement')],

      ['⏱️', 'Mode examen', () => configuration('examen')],

      ['🧮', 'Exercices de calcul', () => configuration('calcul')],

      ['📚', 'QCM par thème', () => configuration('entrainement')],

      ['🎓', 'Évaluation par niveau', () => configuration('examen')],

      ['📊', 'Mes statistiques', statistiques],

      ['🏆', 'Historique', voirHistorique],

      ['🖨️', 'Bilan pédagogique', bilan],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>📝 QCM et exercices</h2>

      <div class="resultat">

        ${banque.length} questions disponibles

        <br>

        ${themes.length} domaines pédagogiques

        <br>

        ${historique.length} évaluations enregistrées

      </div>

      <div class="modules">

        ${modules
          .map(
            ([ic, nom], i) => `

          <button class="module" data-qcm="${i}">

            <span class="icone">${ic}</span>

            <h3>${nom}</h3>

          </button>

        `
          )
          .join('')}

      </div>

      <p class="note">

        Évaluations pédagogiques non certificatives.
        Les résultats sont conservés localement
        lorsque le stockage est disponible.

      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-qcm]').forEach((b) => {
      b.onclick = () => modules[Number(b.dataset.qcm)][2]();
    });
  }

  /* =================================
     CONFIGURATION
     ================================= */

  function configuration(mode) {
    const titre = {
      entrainement: 'Mode entraînement',
      examen: 'Mode examen',
      calcul: 'Exercices numériques',
    }[mode];

    page(
      titre,
      `

      <label for="theme">Thème</label>

      <select id="theme">

        <option value="-1">Tous les thèmes</option>

        ${themes
          .map(
            (t, i) => `

          <option value="${i}">${t}</option>

        `
          )
          .join('')}

      </select>

      <label for="niveau">Niveau indicatif</label>

      <select id="niveau">

        <option value="-1">Tous les niveaux</option>

        ${niveaux
          .map(
            (t, i) => `

          <option value="${i}">${t}</option>

        `
          )
          .join('')}

      </select>

      <label for="quantite">Nombre de questions</label>

      <select id="quantite"></select>

      ${
        mode === 'examen'
          ? `

        <label for="duree">Durée de l’examen</label>

        <select id="duree">

          <option value="5">5 minutes</option>
          <option value="10" selected>10 minutes</option>
          <option value="20">20 minutes</option>
          <option value="30">30 minutes</option>
          <option value="60">60 minutes</option>

        </select>

      `
          : ''
      }

      <div class="resultat" id="disponibles"></div>

      ${bouton('demarrer', 'Commencer')}

      <p class="note">

        ${
          mode === 'examen'
            ? 'Les corrections seront affichées à la fin.'
            : 'Correction immédiate après validation.'
        }

      </p>

    `
    );

    function selection() {
      const t = Number(get('theme').value);
      const n = Number(get('niveau').value);

      return banque.filter(
        (q) =>
          (t === -1 || q.theme === t) &&
          (n === -1 || q.niveau === n) &&
          (mode !== 'calcul' || q.numerique)
      );
    }

    function actualiser() {
      const total = selection().length;

      const nombres = [5, 10, 20, 30, 50, 100].filter((n) => n < total);

      if (total > 0) nombres.push(total);

      get('quantite').innerHTML = nombres
        .map(
          (n) => `

        <option value="${n}">

          ${n} questions

        </option>

      `
        )
        .join('');

      if (nombres.includes(10)) {
        get('quantite').value = '10';
      }

      get('disponibles').textContent = total + ' questions disponibles';

      get('demarrer').disabled = total === 0;
    }

    get('theme').onchange = actualiser;

    get('niveau').onchange = actualiser;

    get('demarrer').onclick = () => {
      const total = Number(get('quantite').value);

      if (total < 1) return;

      const questions = melanger(selection())
        .slice(0, total)
        .map((q) => ({
          ...q,
          choix: melanger(q.choix),
        }));

      const duree =
        mode === 'examen' ? Number(get('duree').value) * 60000 : null;

      session = {
        mode: mode,
        questions: questions,
        index: 0,
        reponses: [],
        debut: Date.now(),
        fin: duree ? Date.now() + duree : null,
        terminee: false,
      };

      afficherQuestion();
    };

    actualiser();
  }

  /* =================================
     AFFICHAGE DES QUESTIONS
     ================================= */

  function afficherQuestion() {
    arreterTemps();

    if (!session || session.terminee) return;

    const s = session;
    const q = s.questions[s.index];
    const total = s.questions.length;

    const numerique = s.mode === 'calcul';

    let reponse = null;

    let valide = false;

    const progression = (s.index / total) * 100;

    page(
      `Question ${s.index + 1} / ${total}`,
      `

      <p>

        ${themes[q.theme]} — ${niveaux[q.niveau]}

      </p>

      <div style="
        height:10px;
        background:#304a69;
        border-radius:8px;
        overflow:hidden;
      ">

        <div style="
          width:${progression}%;
          height:100%;
          background:#60a5fa;
        "></div>

      </div>

      ${
        s.mode === 'examen'
          ? `

        <h3 id="chrono" style="color:#facc15">
          Temps restant
        </h3>

      `
          : ''
      }

      <h3 style="line-height:1.6">

        ${q.question}

      </h3>

      ${
        numerique
          ? `

        <label for="reponseNumerique">

          Votre réponse en ${q.unite || 'valeur numérique'}

        </label>

        <input id="reponseNumerique"
          type="text"
          inputmode="decimal"
          placeholder="Saisir le résultat">

        <p class="note">
          Tolérance : ± 1 %.
        </p>

      `
          : `

        <div id="choix">

          ${q.choix
            .map(
              (c, i) => `

            <button class="module"
              data-reponse="${i}"
              style="
                width:100%;
                text-align:left;
                padding:16px;
                margin:8px 0;
              ">

              ${String.fromCharCode(65 + i)}.
              ${c}

            </button>

          `
            )
            .join('')}

        </div>

      `
      }

      ${bouton('valider', 'Valider la réponse')}

      <div class="resultat" id="correction"
        style="display:none">
      </div>

      ${bouton(
        'suivant',
        s.index === total - 1 ? 'Voir les résultats' : 'Question suivante'
      )}

      <button class="btn" id="terminer">
        Terminer l’évaluation
      </button>

    `
    );

    get('valider').disabled = true;

    get('suivant').style.display = 'none';

    get('retour').onclick = () => {
      if (confirm('Abandonner cette évaluation ?')) {
        menu();
      }
    };

    if (numerique) {
      get('reponseNumerique').oninput = () => {
        const texte = get('reponseNumerique').value.trim().replace(',', '.');

        reponse = texte === '' ? null : Number(texte);

        get('valider').disabled = reponse === null || !Number.isFinite(reponse);
      };
    } else {
      document.querySelectorAll('[data-reponse]').forEach((b) => {
        b.onclick = () => {
          if (valide) return;

          reponse = q.choix[Number(b.dataset.reponse)];

          document.querySelectorAll('[data-reponse]').forEach((x) => {
            x.style.borderColor = '#304a69';
            x.style.background = '#192b44';
          });

          b.style.borderColor = '#60a5fa';
          b.style.background = '#263f65';

          get('valider').disabled = false;
        };
      });
    }

    get('valider').onclick = () => {
      if (valide || reponse === null) return;

      if (s.fin && Date.now() >= s.fin) {
        terminer();

        return;
      }

      valide = true;

      const bon = numerique
        ? Math.abs(reponse - q.resultat) <=
          Math.max(Math.abs(q.resultat) * 0.01, 1e-9)
        : reponse === q.bonne;

      s.reponses.push({
        question: q.question,
        theme: q.theme,
        reponse: numerique ? fmt(reponse) + ' ' + q.unite : reponse,

        bonne: q.bonne,
        correct: bon,
        explication: q.explication,
      });

      get('valider').style.display = 'none';

      if (s.mode === 'examen') {
        avancer();

        return;
      }

      if (numerique) {
        get('reponseNumerique').disabled = true;
      } else {
        document.querySelectorAll('[data-reponse]').forEach((b) => {
          b.disabled = true;

          const c = q.choix[Number(b.dataset.reponse)];

          if (c === q.bonne) {
            b.style.background = '#166534';

            b.style.borderColor = '#4ade80';
          } else if (c === reponse) {
            b.style.background = '#7f1d1d';

            b.style.borderColor = '#fb7185';
          }
        });
      }

      get('correction').style.display = 'block';

      get('correction').innerHTML = `

        <h3 style="
          color:${bon ? '#4ade80' : '#fb7185'}
        ">

          ${bon ? 'Bonne réponse' : 'Réponse incorrecte'}

        </h3>

        <p>Réponse attendue : ${q.bonne}</p>

        <p>${q.explication}</p>

      `;

      get('suivant').style.display = 'block';
    };

    get('suivant').onclick = avancer;

    get('terminer').onclick = () => {
      if (
        confirm(
          'Terminer cette évaluation ? Les questions non répondues seront comptées comme incorrectes.'
        )
      ) {
        terminer();
      }
    };

    if (s.mode === 'examen') {
      function actualiserTemps() {
        if (!get('chrono')) {
          arreterTemps();

          return;
        }

        const secondes = Math.max(
          0,

          Math.ceil((s.fin - Date.now()) / 1000)
        );

        const min = Math.floor(secondes / 60);

        const sec = secondes % 60;

        get('chrono').textContent =
          'Temps restant : ' +
          String(min).padStart(2, '0') +
          ':' +
          String(sec).padStart(2, '0');

        if (secondes === 0) terminer();
      }

      minuterie = setInterval(actualiserTemps, 250);

      actualiserTemps();
    }
  }

  function avancer() {
    if (!session || session.terminee) return;

    if (session.index >= session.questions.length - 1) {
      terminer();
    } else {
      session.index++;

      afficherQuestion();
    }
  }

  /* =================================
     RESULTATS ET NOTATION
     ================================= */

  function terminer() {
    arreterTemps();

    if (!session || session.terminee) return;

    const s = session;

    s.terminee = true;

    const total = s.questions.length;

    const bonnes = s.reponses.filter((r) => r.correct).length;

    const reponses = s.questions.map(
      (q, i) =>
        s.reponses[i] || {
          question: q.question,
          theme: q.theme,
          reponse: 'Non répondue',
          bonne: q.bonne,
          correct: false,
          explication: q.explication,
        }
    );

    const resultat = {
      date: new Date().toISOString(),
      mode: s.mode,
      total: total,
      bonnes: bonnes,
      note: (bonnes / total) * 20,
      duree: Math.round((Date.now() - s.debut) / 1000),
      reponses: reponses,
    };

    historique.unshift(resultat);

    historique = historique.slice(0, 100);

    const ok = sauvegarder();

    afficherResultat(resultat, ok);
  }

  function afficherResultat(r, ok = true) {
    const taux = (r.bonnes / r.total) * 100;

    page(
      'Résultats de l’évaluation',
      `

      <div class="resultat">

        <h2 style="font-size:38px;color:#facc15">

          ${fmt(r.note)} / 20

        </h2>

        <p>

          Bonnes réponses :
          ${r.bonnes} / ${r.total}

        </p>

        <p>

          Réponses incorrectes ou absentes :
          ${r.total - r.bonnes}

        </p>

        <p>

          Réussite : ${fmt(taux)} %

        </p>

      </div>

      <svg viewBox="0 0 300 230"
        width="100%">

        <circle cx="150" cy="105"
          r="85"
          fill="none"
          stroke="#304a69"
          stroke-width="15"/>

        <circle cx="150" cy="105"
          r="85"
          fill="none"
          stroke="#4ade80"
          stroke-width="15"
          stroke-dasharray="${(taux / 100) * 2 * Math.PI * 85} ${
        2 * Math.PI * 85
      }"
          transform="rotate(-90 150 105)"/>

        <text x="150" y="115"
          fill="#facc15"
          font-size="32"
          font-weight="bold"
          text-anchor="middle">

          ${fmt(taux)} %

        </text>

        <text x="150" y="220"
          text-anchor="middle"
          fill="white">

          Taux de réussite

        </text>

      </svg>

      <p>${
        ok
          ? 'Résultat disponible dans l’historique.'
          : 'Stockage local indisponible : résultat temporaire.'
      }</p>

      <h2>Correction détaillée</h2>

      ${r.reponses
        .map(
          (q, i) => `

        <div style="
          padding:15px;
          background:#192b44;
          border-radius:8px;
          margin:12px 0;
          border-left:4px solid ${q.correct ? '#4ade80' : '#fb7185'};
        ">

          <h3>

            ${i + 1}. ${q.question}

          </h3>

          <p>Votre réponse : ${q.reponse}</p>

          <p style="color:#4ade80">

            Réponse attendue : ${q.bonne}

          </p>

          <p>${q.explication}</p>

        </div>

      `
        )
        .join('')}

      ${bouton('imprimer', 'Imprimer mon résultat')}

      ${bouton('nouveau', 'Nouvelle évaluation')}

    `
    );

    get('imprimer').onclick = () => {
      imprimerTexte(texteResultat(r));
    };

    get('nouveau').onclick = menu;
  }

  /* =================================
     HISTORIQUE
     ================================= */

  function voirHistorique() {
    page(
      'Historique des résultats',
      `

      ${
        historique.length === 0
          ? '<p>Aucune évaluation enregistrée.</p>'
          : historique
              .map(
                (r, i) => `

          <button class="module"
            data-resultat="${i}"
            style="
              display:block;
              width:100%;
              margin:10px 0;
              text-align:left;
              padding:15px;
            ">

            <h3 style="color:#facc15">

              ${fmt(r.note)} / 20

            </h3>

            <p>

              ${new Date(r.date).toLocaleString('fr-FR')}

            </p>

            <p>

              Mode : ${r.mode}

            </p>

            <p>

              ${r.bonnes}/${r.total}
              bonnes réponses

            </p>

          </button>

        `
              )
              .join('')
      }

      ${bouton('effacer', 'Effacer l’historique')}

    `
    );

    document.querySelectorAll('[data-resultat]').forEach((b) => {
      b.onclick = () =>
        afficherResultat(historique[Number(b.dataset.resultat)]);
    });

    get('effacer').onclick = () => {
      if (!confirm('Supprimer tous les résultats enregistrés ?')) return;

      historique = [];

      if (!sauvegarder()) {
        alert('Stockage local indisponible.');
      }

      voirHistorique();
    };
  }

  /* =================================
     STATISTIQUES PAR THEME
     ================================= */

  function donneesStatistiques() {
    return themes.map((t, i) => {
      const questions = historique.flatMap((r) =>
        r.reponses.filter((q) => q.theme === i)
      );

      const total = questions.length;

      const bonnes = questions.filter((q) => q.correct).length;

      return {
        theme: t,
        total: total,
        bonnes: bonnes,
        taux: total ? (bonnes / total) * 100 : null,
      };
    });
  }

  function statistiques() {
    const stats = donneesStatistiques();

    const total = historique.reduce((a, r) => a + r.total, 0);

    const bonnes = historique.reduce((a, r) => a + r.bonnes, 0);

    const moyenne = total ? fmt((bonnes / total) * 20) : '—';

    const meilleure = historique.length
      ? fmt(Math.max(...historique.map((r) => r.note)))
      : '—';

    page(
      'Mes statistiques',
      `

      <div class="resultat">

        <p>

          Évaluations : ${historique.length}

        </p>

        <p>

          Questions évaluées : ${total}

        </p>

        <p>

          Note moyenne pondérée :
          ${moyenne} / 20

        </p>

        <p>

          Meilleure note :
          ${meilleure} / 20

        </p>

      </div>

      <h3>Réussite par domaine</h3>

      ${stats
        .map(
          (t) => `

        <div style="margin:20px 0">

          <p>

            ${t.theme}

          </p>

          <p style="color:#facc15">

            ${
              t.total
                ? fmt(t.taux) + ' % — ' + t.bonnes + '/' + t.total
                : 'Non évalué'
            }

          </p>

          <div style="
            height:14px;
            background:#304a69;
            border-radius:7px;
            overflow:hidden;
          ">

            <div style="
              width:${t.taux || 0}%;
              height:100%;
              background:${
                t.taux >= 75 ? '#4ade80' : t.taux >= 50 ? '#facc15' : '#fb7185'
              };
            "></div>

          </div>

        </div>

      `
        )
        .join('')}

      ${bouton('bilan', 'Afficher le bilan pédagogique')}

      <p class="note">

        Les statistiques incluent les questions
        répétées et les évaluations interrompues
        puis terminées.

      </p>

    `
    );

    get('bilan').onclick = bilan;
  }

  /* =================================
     BILAN PEDAGOGIQUE
     ================================= */

  function texteResultat(r) {
    return [
      'ÉLECTROTECH PRO',
      'RÉSULTAT D’ÉVALUATION',
      '',
      new Date(r.date).toLocaleString('fr-FR'),
      'Mode : ' + r.mode,
      'Note : ' + fmt(r.note) + ' / 20',
      'Bonnes réponses : ' + r.bonnes + '/' + r.total,
      '',
      ...r.reponses.map((q, i) =>
        [
          i + 1 + '. ' + q.question,
          'Réponse donnée : ' + q.reponse,
          'Réponse attendue : ' + q.bonne,
          q.explication,
          '',
        ].join('\n')
      ),
    ].join('\n');
  }

  function texteBilan() {
    const stats = donneesStatistiques();

    const total = historique.reduce((a, r) => a + r.total, 0);

    const bonnes = historique.reduce((a, r) => a + r.bonnes, 0);

    return [
      'ÉLECTROTECH PRO',
      'BILAN PÉDAGOGIQUE',
      '',
      'Date : ' + new Date().toLocaleDateString('fr-FR'),

      'Évaluations : ' + historique.length,

      'Questions évaluées : ' + total,

      'Note moyenne : ' +
        (total ? fmt((bonnes / total) * 20) + ' / 20' : 'Non évalué'),

      '',
      'RÉSULTATS PAR THÈME',
      '',

      ...stats.map(
        (s) =>
          s.theme +
          ' : ' +
          (s.total
            ? fmt(s.taux) + ' % (' + s.bonnes + '/' + s.total + ')'
            : 'Non évalué')
      ),

      '',
      'Document pédagogique non certificatif.',
    ].join('\n');
  }

  function imprimerTexte(texte) {
    const f = window.open('', '_blank');

    if (!f) {
      alert('Fenêtre bloquée par le navigateur.');

      return;
    }

    f.document.title = 'ÉLECTROTECH PRO — Bilan';

    const pre = f.document.createElement('pre');

    pre.style.fontFamily = 'Arial, sans-serif';

    pre.style.lineHeight = '1.6';

    pre.style.whiteSpace = 'pre-wrap';

    pre.style.overflowWrap = 'anywhere';

    pre.style.margin = '25px';

    pre.textContent = texte;

    f.document.body.appendChild(pre);

    f.focus();

    f.print();
  }

  function bilan() {
    page(
      'Bilan pédagogique',
      `

      <pre id="texteBilan"
        style="
          white-space:pre-wrap;
          overflow-wrap:anywhere;
          line-height:1.7;
          font-family:Arial,sans-serif;
        ">
      </pre>

      ${bouton('imprimer', 'Imprimer le bilan')}

      ${bouton('telecharger', 'Télécharger le bilan TXT')}

    `
    );

    get('texteBilan').textContent = texteBilan();

    get('imprimer').onclick = () => {
      imprimerTexte(texteBilan());
    };

    get('telecharger').onclick = () => {
      const blob = new Blob(
        [texteBilan()],

        { type: 'text/plain;charset=utf-8' }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');

      a.href = url;

      a.download = 'bilan-electrotech-pro.txt';

      document.body.appendChild(a);

      a.click();

      a.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }

  /* =================================
     DEMARRAGE DU MODULE
     ================================= */

  menu();
}
