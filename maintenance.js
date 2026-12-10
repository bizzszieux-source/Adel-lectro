export function ouvrirMaintenance(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumFractionDigits: 3,
    });

  /* =================================
     OUTILS COMMUNS
     ================================= */

  function page(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Maintenance électrique
      </button>

      <h2>${titre}</h2>

      <div class="calculateur">

        ${contenu}

        <p class="note">
          Support pédagogique et simulations
          virtuelles. Toute intervention réelle
          nécessite une analyse des risques
          et les autorisations appropriées.
        </p>

      </div>

    `);

    get('retour').onclick = menu;
  }

  function bouton(id, nom) {
    return `
      <button class="btn calculer" id="${id}">
        ${nom}
      </button>
    `;
  }

  function tableau(entetes, lignes) {
    return `

      <div style="overflow-x:auto">

        <table style="
          width:100%;
          border-collapse:collapse;
          line-height:1.6;
        ">

          <thead>

            <tr>

              ${entetes
                .map(
                  (t) => `

                <th style="
                  text-align:left;
                  padding:10px;
                  color:#facc15;
                ">${t}</th>

              `
                )
                .join('')}

            </tr>

          </thead>

          <tbody>

            ${lignes
              .map(
                (l) => `

              <tr style="
                border-bottom:1px solid #304a69;
              ">

                ${l
                  .map(
                    (t) => `

                  <td style="padding:10px">
                    ${t}
                  </td>

                `
                  )
                  .join('')}

              </tr>

            `
              )
              .join('')}

          </tbody>

        </table>

      </div>

    `;
  }

  function fiche(titre, contenu) {
    page(titre, contenu);
  }

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const modules = [
      ['🔍', 'Diagnostic électrique', diagnostic],

      ['📋', 'Maintenance préventive', preventive],

      ['🔧', 'Maintenance corrective', corrective],

      ['📈', 'Maintenance prédictive', predictive],

      ['🧰', 'Multimètre virtuel', multimetre],

      ['⚡', 'Pince ampèremétrique', pince],

      ['🛡️', 'Mégohmmètre virtuel', megohmmetre],

      ['⚙️', 'Diagnostic moteur', diagnosticMoteur],

      ['🔌', 'Diagnostic contacteur', diagnosticContacteur],

      ['📊', 'AMDEC', amdec],

      ['⏱️', 'MTBF', () => indicateurs('MTBF')],

      ['⏱️', 'MTTR', () => indicateurs('MTTR')],

      ['📉', 'Disponibilité', () => indicateurs('Disponibilité')],

      ['🌳', 'Arbre de diagnostic', arbre],

      ['📝', 'Rapport de maintenance', rapport],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>🔧 Maintenance électrique</h2>

      <p class="description">

        Diagnostic, fiabilité, maintenabilité
        et recherche de pannes.

      </p>

      <div class="modules">

        ${modules
          .map(
            ([icone, nom], i) => `

          <button class="module" data-maintenance="${i}">

            <span class="icone">${icone}</span>

            <h3>${nom}</h3>

          </button>

        `
          )
          .join('')}

      </div>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-maintenance]').forEach((b) => {
      b.onclick = () => modules[Number(b.dataset.maintenance)][2]();
    });
  }

  /* =================================
     DIAGNOSTIC ELECTRIQUE
     ================================= */

  function diagnostic() {
    const symptomes = [
      [
        'Absence de fonctionnement',
        'Alimentation absente, protection ouverte ou défaut de commande.',
      ],

      [
        'Fonctionnement intermittent',
        'Connexion dégradée, contact instable ou défaut de commande.',
      ],

      [
        'Déclenchement de protection',
        'Surcharge, court-circuit ou défaut d’isolement selon la protection.',
      ],

      [
        'Échauffement anormal',
        'Surcharge, ventilation insuffisante ou connexion dégradée.',
      ],

      [
        'Bruit ou vibration anormale',
        'Défaut mécanique, déséquilibre ou problème de fixation.',
      ],

      [
        'Consommation excessive',
        'Surcharge, défaut mécanique ou rendement dégradé.',
      ],
    ];

    page(
      'Diagnostic électrique',
      `

      <h3>Identification des symptômes</h3>

      ${tableau(['Symptôme', 'Hypothèses possibles'], symptomes)}

      <h3>Méthodologie générale</h3>

      <p>

        Recueillir les informations,
        consulter le dossier technique,
        identifier les hypothèses,
        analyser les risques et planifier
        les contrôles autorisés.

      </p>

      <p>

        Un symptôme ne suffit pas à confirmer
        une cause de défaillance.

      </p>

    `
    );
  }

  /* =================================
     MAINTENANCE PREVENTIVE
     ================================= */

  function preventive() {
    const controles = [
      'Dossier technique disponible',

      'Historique des interventions consulté',

      'Analyse des risques réalisée',

      'État extérieur des équipements contrôlé',

      'Anomalies visuelles recensées',

      'État des enveloppes contrôlé',

      'État de la ventilation contrôlé',

      'État des repérages contrôlé',

      'Contrôles prescrits documentés',

      'Compte rendu de maintenance établi',
    ];

    page(
      'Maintenance préventive',
      `

      <h3>Liste de contrôle pédagogique</h3>

      <div id="checklist">

        ${controles
          .map(
            (t, i) => `

          <label style="
            display:flex;
            align-items:center;
            gap:12px;
            padding:12px 0;
            border-bottom:1px solid #304a69;
          ">

            <input type="checkbox"
              id="check${i}"
              style="
                width:22px;
                height:22px;
                margin:0;
                flex-shrink:0;
              ">

            <span>${t}</span>

          </label>

        `
          )
          .join('')}

      </div>

      <div class="resultat" id="resultat"></div>

      <div style="
        height:20px;
        background:#304a69;
        border-radius:8px;
        overflow:hidden;
      ">

        <div id="barre"
          style="
            width:0%;
            height:100%;
            background:#4ade80;
          ">
        </div>

      </div>

      ${bouton('reset', 'Réinitialiser')}

      <p class="note">
        Cette liste ne constitue pas un plan
        de maintenance exhaustif ni une
        autorisation de remise en service.
      </p>

    `
    );

    function actualiser() {
      const n = controles.filter((t, i) => get('check' + i).checked).length;

      const taux = (n / controles.length) * 100;

      get('resultat').textContent =
        n +
        ' / ' +
        controles.length +
        ' contrôles renseignés — ' +
        fmt(taux) +
        ' %';

      get('barre').style.width = taux + '%';
    }

    controles.forEach((t, i) => {
      get('check' + i).onchange = actualiser;
    });

    get('reset').onclick = () => {
      controles.forEach((t, i) => {
        get('check' + i).checked = false;
      });

      actualiser();
    };

    actualiser();
  }

  /* =================================
     MAINTENANCE CORRECTIVE
     ================================= */

  function corrective() {
    fiche(
      'Maintenance corrective',
      `

      <h3>Définition</h3>

      <p>

        Maintenance réalisée après détection
        d'une défaillance afin de rétablir
        la fonction requise.

      </p>

      ${tableau(
        ['Type', 'Principe'],
        [
          [
            'Maintenance palliative',
            'Rétablissement provisoire d’une fonction selon les conditions autorisées.',
          ],

          [
            'Maintenance curative',
            'Réparation destinée à supprimer la défaillance identifiée.',
          ],
        ]
      )}

      <h3>Organisation</h3>

      <p>

        Identification de la défaillance,
        préparation de l'intervention,
        mise en sécurité, réparation
        et contrôles de validation.

      </p>

      <h3>Traçabilité</h3>

      <p>

        Enregistrer les symptômes,
        les causes confirmées,
        les pièces remplacées,
        les temps d'arrêt et les résultats
        des contrôles.

      </p>

    `
    );
  }

  /* =================================
     MAINTENANCE PREDICTIVE
     ================================= */

  function predictive() {
    const valeurs = [42, 44, 47, 51, 55, 61, 68, 74];

    page(
      'Maintenance prédictive',
      `

      <h3>Suivi de température simulé</h3>

      <label for="seuil">
        Seuil pédagogique d'alerte (°C)
      </label>

      <input id="seuil"
        type="number"
        min="1"
        max="150"
        value="65">

      <svg id="graphique"
        viewBox="0 0 360 260"
        width="100%">
      </svg>

      <div class="resultat" id="resultat"></div>

      <h3>Indicateurs possibles</h3>

      <p>

        Température, vibrations,
        courant absorbé, bruit,
        qualité de l'énergie
        et évolution de l'isolement.

      </p>

      <p class="note">

        Données fictives.
        Le seuil ne correspond pas à une
        limite admissible universelle.

      </p>

    `
    );

    function actualiser() {
      const seuil = Number(get('seuil').value);

      if (!get('seuil').checkValidity() || !get('seuil').value) {
        get('resultat').textContent = 'Saisissez un seuil valide.';

        get('graphique').innerHTML = '';

        return;
      }

      const ymax = Math.max(100, seuil + 10);

      const y = (v) => 210 - (v / ymax) * 180;

      let svg = '';

      for (let j = 0; j <= 5; j++) {
        const v = (j * ymax) / 5;

        svg += `

          <line x1="45" y1="${y(v)}"
            x2="340" y2="${y(v)}"
            stroke="#304a69"/>

          <text x="35" y="${y(v) + 4}"
            text-anchor="end"
            fill="white"
            font-size="10">

            ${fmt(v)}

          </text>

        `;
      }

      svg += `

        <line x1="45" y1="${y(seuil)}"
          x2="340" y2="${y(seuil)}"
          stroke="#fb7185"
          stroke-width="2"
          stroke-dasharray="5 4"/>

        <polyline
          points="${valeurs.map((v, i) => 45 + i * 40 + ',' + y(v)).join(' ')}"
          fill="none"
          stroke="#60a5fa"
          stroke-width="3"/>

        ${valeurs
          .map(
            (v, i) => `

          <circle cx="${45 + i * 40}"
            cy="${y(v)}" r="4"
            fill="${v >= seuil ? '#fb7185' : '#4ade80'}"/>

          <text x="${45 + i * 40}" y="230"
            text-anchor="middle"
            font-size="10"
            fill="white">

            J${i + 1}

          </text>

        `
          )
          .join('')}

        <text x="180" y="252"
          text-anchor="middle"
          font-size="11"
          fill="#94a3b8">
          Jours de suivi
        </text>

      `;

      get('graphique').innerHTML = svg;

      const derniere = valeurs[valeurs.length - 1];

      get('resultat').innerHTML = `

        Dernière valeur : ${derniere} °C

        <br>

        Évolution : +${derniere - valeurs[0]} °C

        <br>

        <span style="
          color:${derniere >= seuil ? '#fb7185' : '#4ade80'}
        ">

          ${derniere >= seuil ? 'Alerte pédagogique' : 'Seuil non atteint'}

        </span>

      `;
    }

    get('seuil').oninput = actualiser;

    actualiser();
  }

  /* =================================
     MULTIMETRE VIRTUEL
     ================================= */

  function multimetre() {
    page(
      'Multimètre virtuel',
      `

      <label for="mode">
        Fonction de mesure
      </label>

      <select id="mode">

        <option value="VAC">Tension alternative V~</option>

        <option value="OHM">Résistance Ω</option>

        <option value="CONT">Continuité</option>

      </select>

      <label for="panne">
        État du système virtuel
      </label>

      <select id="panne">

        <option value="normal">Fonctionnement normal</option>

        <option value="source">Alimentation absente</option>

        <option value="fusible">Fusible coupé</option>

        <option value="contact">Contact ouvert</option>

      </select>

      <div id="points">

        <label for="point">
          Point de mesure virtuel
        </label>

        <select id="point">

          <option value="0">Source</option>

          <option value="1">Sortie protection</option>

          <option value="2">Récepteur</option>

        </select>

      </div>

      <svg id="appareil"
        viewBox="0 0 360 310"
        width="100%">
      </svg>

      <div class="resultat" id="resultat"></div>

      ${bouton('reset', 'Réinitialiser')}

    `
    );

    function actualiser() {
      const mode = get('mode').value;

      const panne = get('panne').value;

      const point = Number(get('point').value);

      const tensions = {
        normal: [230, 230, 230],

        source: [0, 0, 0],

        fusible: [230, 0, 0],

        contact: [230, 230, 0],
      };

      let mesure = '';

      let analyse = '';

      if (mode === 'VAC') {
        mesure = tensions[panne][point] + ' V';

        analyse = 'Tension alternative virtuelle.';
      } else {
        mesure = panne === 'fusible' ? 'OL' : '0,3 Ω';

        analyse =
          mode === 'CONT'
            ? panne === 'fusible'
              ? 'Absence de continuité du fusible virtuel.'
              : 'Continuité du fusible virtuel détectée.'
            : 'Mesure virtuelle sur un fusible isolé.';
      }

      get('points').style.display = mode === 'VAC' ? 'block' : 'none';

      get('appareil').innerHTML = `

        <rect x="95" y="5"
          width="170" height="300"
          rx="20" fill="#eab308"/>

        <rect x="105" y="15"
          width="150" height="280"
          rx="15" fill="#263345"/>

        <rect x="118" y="35"
          width="124" height="65"
          rx="5" fill="#b5c8a9"/>

        <text x="180" y="53"
          text-anchor="middle"
          fill="#334155"
          font-size="11">

          ${mode}

        </text>

        <text x="180" y="84"
          text-anchor="middle"
          font-family="monospace"
          font-size="27"
          font-weight="bold"
          fill="#17251c">

          ${mesure}

        </text>

        <circle cx="180" cy="175"
          r="46"
          fill="#101827"
          stroke="#64748b"/>

        <circle cx="180" cy="175"
          r="32" fill="#475569"/>

        <rect x="172" y="145"
          width="16" height="60"
          rx="5" fill="#94a3b8"
          transform="rotate(${
            mode === 'VAC' ? -45 : mode === 'OHM' ? 45 : 135
          } 180 175)"/>

        <text x="130" y="130"
          fill="${mode === 'VAC' ? '#facc15' : 'white'}">
          V~
        </text>

        <text x="222" y="130"
          fill="${mode === 'OHM' ? '#facc15' : 'white'}">
          Ω
        </text>

        <text x="180" y="240"
          text-anchor="middle"
          font-size="12"
          fill="${mode === 'CONT' ? '#facc15' : 'white'}">
          Continuité
        </text>

        <circle cx="140" cy="265"
          r="10" fill="#0b1220"
          stroke="#94a3b8"/>

        <circle cx="220" cy="265"
          r="10" fill="#dc2626"
          stroke="#fb7185"/>

        <text x="140" y="286"
          fill="white" font-size="10"
          text-anchor="middle">
          COM
        </text>

        <text x="220" y="286"
          fill="white" font-size="10"
          text-anchor="middle">
          V Ω
        </text>

      `;

      get('resultat').innerHTML = `

        <h2 style="color:#facc15">
          ${mesure}
        </h2>

        <p>${analyse}</p>

        <p class="note">

          ${
            mode === 'VAC'
              ? 'Valeurs fictives du circuit idéal.'
              : 'Simulation distincte, sur composant isolé et hors tension.'
          }

        </p>

      `;
    }

    ['mode', 'panne', 'point'].forEach((id) => {
      get(id).onchange = actualiser;
    });

    get('reset').onclick = () => {
      get('mode').value = 'VAC';

      get('panne').value = 'normal';

      get('point').value = '0';

      actualiser();
    };

    actualiser();
  }

  /* =================================
     PINCE AMPEREMETRIQUE
     ================================= */

  function pince() {
    page(
      'Pince ampèremétrique virtuelle',
      `

      <label for="courant">
        Courant de charge simulé (A)
      </label>

      <input id="courant"
        type="range"
        min="0" max="100"
        step="0.5"
        value="12">

      <label for="mode">
        Conducteurs virtuellement entourés
      </label>

      <select id="mode">

        <option value="1">
          Un conducteur actif
        </option>

        <option value="2">
          Phase et neutre sans fuite
        </option>

      </select>

      <svg id="appareil"
        viewBox="0 0 340 300"
        width="100%">
      </svg>

      <div class="resultat" id="resultat"></div>

      <p class="note">

        Les courants opposés de même valeur
        produisent une somme nulle dans
        ce modèle idéal.

      </p>

    `
    );

    function actualiser() {
      const i = Number(get('courant').value);

      const double = get('mode').value === '2';

      const mesure = double ? 0 : i;

      get('appareil').innerHTML = `

        <ellipse cx="170" cy="65"
          rx="55" ry="48"
          fill="none"
          stroke="#f59e0b"
          stroke-width="24"/>

        <circle cx="${double ? 155 : 170}"
          cy="65" r="13"
          fill="#fb923c"
          stroke="white"/>

        ${
          double
            ? `

          <circle cx="185" cy="65"
            r="13"
            fill="#60a5fa"
            stroke="white"/>

        `
            : ''
        }

        <rect x="115" y="105"
          width="110" height="180"
          rx="15"
          fill="#475569"
          stroke="#94a3b8"/>

        <rect x="128" y="135"
          width="84" height="55"
          rx="5"
          fill="#b5c8a9"/>

        <text x="170" y="170"
          text-anchor="middle"
          font-size="21"
          font-family="monospace"
          fill="#17251c">

          ${fmt(mesure)} A

        </text>

        <circle cx="170" cy="235"
          r="23"
          fill="#192b44"
          stroke="#94a3b8"/>

        <text x="170" y="240"
          text-anchor="middle"
          fill="white">
          A~
        </text>

      `;

      get('resultat').innerHTML = `

        Courant de charge : ${fmt(i)} A

        <br>

        Courant indiqué : ${fmt(mesure)} A

        <br>

        ${
          double
            ? 'Somme des courants opposés : 0 A'
            : 'Mesure du courant dans un conducteur virtuel'
        }

      `;
    }

    get('courant').oninput = actualiser;

    get('mode').onchange = actualiser;

    actualiser();
  }

  /* =================================
     MEGOHMMETRE VIRTUEL
     ================================= */

  function megohmmetre() {
    page(
      'Mégohmmètre virtuel',
      `

      <h3>Étude théorique de l'isolement</h3>

      <label for="u">
        Tension d'essai fictive (V)
      </label>

      <select id="u">

        <option value="250">250 V</option>

        <option value="500" selected>500 V</option>

        <option value="1000">1000 V</option>

      </select>

      <label for="r">
        Résistance d'isolement simulée (MΩ)
      </label>

      <input id="r"
        type="number"
        min="0.001"
        max="1000000"
        step="any"
        value="100">

      <div class="formule">
        I = U / R
      </div>

      <svg id="appareil"
        viewBox="0 0 340 230"
        width="100%">
      </svg>

      <div class="resultat" id="resultat"></div>

      <p class="note">

        Aucun critère universel de conformité
        n'est appliqué. La tension d'essai et
        les limites admissibles dépendent
        du matériel et du référentiel.

      </p>

    `
    );

    function actualiser() {
      const u = Number(get('u').value);

      const r = get('r').valueAsNumber;

      if (!get('r').checkValidity() || !Number.isFinite(r)) {
        get('resultat').textContent = 'Résistance non valide.';

        get('appareil').innerHTML = '';

        return;
      }

      const i = u / r;

      get('appareil').innerHTML = `

        <rect x="60" y="15"
          width="220" height="200"
          rx="15" fill="#eab308"/>

        <rect x="72" y="27"
          width="196" height="176"
          rx="10" fill="#263345"/>

        <rect x="90" y="50"
          width="160" height="75"
          rx="5" fill="#b5c8a9"/>

        <text x="170" y="72"
          text-anchor="middle"
          font-size="13"
          fill="#334155">

          ISOLEMENT VIRTUEL

        </text>

        <text x="170" y="105"
          text-anchor="middle"
          font-size="24"
          font-family="monospace"
          fill="#17251c">

          ${fmt(r)} MΩ

        </text>

        <circle cx="170" cy="166"
          r="25"
          fill="#192b44"
          stroke="#94a3b8"/>

        <text x="170" y="171"
          text-anchor="middle"
          fill="white"
          font-size="12">

          ${u} V

        </text>

      `;

      get('resultat').innerHTML = `

        Résistance simulée : ${fmt(r)} MΩ

        <br>

        Courant théorique : ${fmt(i)} µA

      `;
    }

    get('u').onchange = actualiser;

    get('r').oninput = actualiser;

    actualiser();
  }

  /* =================================
     DIAGNOSTIC MOTEUR ET CONTACTEUR
     ================================= */

  function scenarios(titre, donnees) {
    page(
      titre,
      `

      <label for="scenario">
        Sélectionner un scénario
      </label>

      <select id="scenario">

        ${donnees
          .map(
            (d, i) => `

          <option value="${i}">
            Cas ${i + 1} : ${d[0]}
          </option>

        `
          )
          .join('')}

      </select>

      <div id="symptomes"></div>

      <label for="hypothese">
        Hypothèse de diagnostic
      </label>

      <select id="hypothese"></select>

      ${bouton('verifier', 'Vérifier mon diagnostic')}

      <div class="resultat" id="resultat"></div>

    `
    );

    function actualiser() {
      const d = donnees[Number(get('scenario').value)];

      get('symptomes').innerHTML = `

        <h3>Observations virtuelles</h3>

        ${d[1].map((t) => '<p>• ' + t + '</p>').join('')}

      `;

      get('hypothese').innerHTML = d[2]
        .map(
          (t, i) => `

          <option value="${i}">
            ${t}
          </option>

        `
        )
        .join('');

      get('resultat').textContent = 'Choisissez votre hypothèse.';
    }

    get('scenario').onchange = actualiser;

    get('verifier').onclick = () => {
      const d = donnees[Number(get('scenario').value)];

      const bon = Number(get('hypothese').value) === d[3];

      get('resultat').innerHTML = `

        <p style="color:${bon ? '#4ade80' : '#fb7185'}">

          ${bon ? 'Bonne réponse' : 'Hypothèse différente du scénario'}

        </p>

        <p>Cause simulée : ${d[2][d[3]]}</p>

        <p>${d[4]}</p>

      `;
    };

    actualiser();
  }

  function diagnosticMoteur() {
    scenarios('Diagnostic moteur asynchrone', [
      [
        'Moteur arrêté',

        [
          'Commande de marche présente.',

          'Alimentation du moteur absente.',

          'Protection signalée ouverte.',
        ],

        ['Roulement usé', 'Protection déclenchée', 'Ventilation insuffisante'],

        1,

        'Dans ce scénario, la protection ouverte explique l’absence d’alimentation. La cause du déclenchement reste à rechercher.',
      ],

      [
        'Échauffement du moteur',

        [
          'Courants équilibrés mais élevés.',

          'Charge mécanique supérieure à la valeur prévue.',

          'Ventilation normale dans le modèle.',
        ],

        [
          'Surcharge mécanique',

          'Absence de tension',

          'Bobine de contacteur ouverte',
        ],

        0,

        'Une charge excessive peut augmenter le courant absorbé et les pertes thermiques.',
      ],

      [
        'Vibrations anormales',

        [
          'Alimentation équilibrée.',

          'Bruit mécanique localisé.',

          'Roulement signalé dégradé.',
        ],

        ['Fusible coupé', 'Défaut de commande', 'Roulement dégradé'],

        2,

        'Le défaut mécanique est la cause retenue dans ce scénario fictif.',
      ],
    ]);
  }

  function diagnosticContacteur() {
    scenarios('Diagnostic contacteur', [
      [
        'Contacteur non commandé',

        [
          'Demande de marche présente.',

          'Tension de commande virtuelle absente.',

          'Bobine simulée intacte.',
        ],

        [
          'Défaut du circuit de commande',

          'Contacts soudés',

          'Surcharge mécanique',
        ],

        0,

        'Le scénario indique une absence de commande électrique.',
      ],

      [
        'Bobine inactive',

        [
          'Tension de commande nominale présente.',

          'Bobine simulée en circuit ouvert.',

          'Armature immobile.',
        ],

        ['Protection mécanique', 'Bobine coupée', 'Contact auxiliaire fermé'],

        1,

        'La coupure de la bobine est explicitement définie dans le scénario.',
      ],

      [
        'Contact principal dégradé',

        [
          'Bobine excitée.',

          'Un contact ne conduit pas dans le modèle.',

          'Autres contacts fonctionnels.',
        ],

        [
          'Alimentation générale absente',

          'Bobine non alimentée',

          'Contact principal défaillant',
        ],

        2,

        'Le défaut est localisé au contact principal simulé.',
      ],
    ]);
  }

  /* =================================
     AMDEC
     ================================= */

  function amdec() {
    page(
      'Calculateur AMDEC',
      `

      <p>

        Analyse des modes de défaillance,
        de leurs effets et de leur criticité.

      </p>

      ${[
        ['g', 'Gravité', 4],

        ['f', 'Fréquence', 3],

        ['d', 'Non-détection', 2],
      ]
        .map(
          ([id, nom, v]) => `

        <label for="${id}">

          ${nom} :
          <strong id="${id}val">${v}</strong>/5

        </label>

        <input id="${id}"
          type="range"
          min="1" max="5"
          step="1" value="${v}">

      `
        )
        .join('')}

      <div class="formule">
        C = G × F × D
      </div>

      <div class="resultat" id="resultat"></div>

      <h3>Matrice de criticité</h3>

      <svg id="matrice"
        viewBox="0 0 340 290"
        width="100%">
      </svg>

      ${bouton('reset', 'Réinitialiser')}

      <p class="note">

        Échelle et seuils pédagogiques arbitraires.
        Ne constituent pas une méthode officielle
        de classement des risques.

      </p>

    `
    );

    function couleur(c) {
      return c >= 60 ? '#dc2626' : c >= 25 ? '#d97706' : '#15803d';
    }

    function actualiser() {
      const g = Number(get('g').value);

      const f = Number(get('f').value);

      const d = Number(get('d').value);

      const c = g * f * d;

      get('gval').textContent = g;

      get('fval').textContent = f;

      get('dval').textContent = d;

      const niveau = c >= 60 ? 'Élevée' : c >= 25 ? 'Intermédiaire' : 'Faible';

      get('resultat').innerHTML = `

        <h2>Criticité : ${c} / 125</h2>

        <p>Classe pédagogique : ${niveau}</p>

      `;

      let svg = '';

      for (let y = 5; y >= 1; y--) {
        for (let x = 1; x <= 5; x++) {
          const px = 65 + (x - 1) * 48;

          const py = 10 + (5 - y) * 48;

          svg += `

            <rect x="${px}" y="${py}"
              width="44" height="44"
              rx="4"
              fill="${couleur(x * y * d)}"
              stroke="${x === f && y === g ? 'white' : 'none'}"
              stroke-width="3"/>

            <text x="${px + 22}" y="${py + 27}"
              text-anchor="middle"
              fill="white"
              font-size="13">

              ${x * y * d}

            </text>

          `;
        }

        svg += `

          <text x="45" y="${37 + (5 - y) * 48}"
            text-anchor="middle"
            fill="white"
            font-size="12">

            ${y}

          </text>

        `;
      }

      for (let x = 1; x <= 5; x++) {
        svg += `

          <text x="${87 + (x - 1) * 48}"
            y="265"
            text-anchor="middle"
            fill="white"
            font-size="12">

            ${x}

          </text>

        `;
      }

      svg += `

        <text x="180" y="285"
          text-anchor="middle"
          fill="#facc15"
          font-size="12">

          Fréquence

        </text>

        <text x="15" y="130"
          transform="rotate(-90 15 130)"
          text-anchor="middle"
          fill="#facc15"
          font-size="12">

          Gravité

        </text>

      `;

      get('matrice').innerHTML = svg;
    }

    ['g', 'f', 'd'].forEach((id) => {
      get(id).oninput = actualiser;
    });

    get('reset').onclick = () => {
      get('g').value = 4;

      get('f').value = 3;

      get('d').value = 2;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     MTBF MTTR DISPONIBILITE
     ================================= */

  function indicateurs(type) {
    page(
      type,
      `

      <label for="tf">
        Temps cumulé de fonctionnement (h)
      </label>

      <input id="tf"
        type="number"
        min="0.001"
        step="any"
        value="1000">

      <label for="n">
        Nombre de défaillances réparées
      </label>

      <input id="n"
        type="number"
        min="1"
        step="1"
        value="5">

      <label for="tr">
        Temps cumulé de réparation (h)
      </label>

      <input id="tr"
        type="number"
        min="0"
        step="any"
        value="20">

      <div class="formule">

        MTBF = Tf / N

        <br>

        MTTR = Tr / N

        <br>

        D = MTBF / (MTBF + MTTR) × 100

      </div>

      <div class="resultat" id="resultat"></div>

      <svg id="graphique"
        viewBox="0 0 340 190"
        width="100%">
      </svg>

      ${bouton('reset', 'Réinitialiser')}

      <p class="note">

        Modèle simplifié sur une période commune.
        Les temps logistiques et les autres
        indisponibilités ne sont pas inclus.

      </p>

    `
    );

    function actualiser() {
      const tf = get('tf').valueAsNumber;

      const n = get('n').valueAsNumber;

      const tr = get('tr').valueAsNumber;

      const valide = ['tf', 'n', 'tr'].every(
        (id) =>
          get(id).checkValidity() && Number.isFinite(get(id).valueAsNumber)
      );

      if (!valide) {
        get('resultat').textContent = 'Vérifiez les données saisies.';

        get('graphique').innerHTML = '';

        return;
      }

      const mtbf = tf / n;

      const mttr = tr / n;

      const d = (tf / (tf + tr)) * 100;

      get('resultat').innerHTML = `

        <p>MTBF : ${fmt(mtbf)} h</p>

        <p>MTTR : ${fmt(mttr)} h</p>

        <p>Disponibilité : ${fmt(d)} %</p>

        <p>Indisponibilité : ${fmt(100 - d)} %</p>

      `;

      get('graphique').innerHTML = `

        <path d="M50 145 A120 120 0 0 1 290 145"
          stroke="#304a69"
          stroke-width="20"
          fill="none"
          stroke-linecap="round"/>

        <path d="M50 145 A120 120 0 0 1 290 145"
          stroke="#4ade80"
          stroke-width="20"
          fill="none"
          stroke-linecap="round"
          stroke-dasharray="${(d / 100) * Math.PI * 120}
            ${Math.PI * 120}"/>

        <text x="170" y="120"
          text-anchor="middle"
          font-size="30"
          font-weight="bold"
          fill="#4ade80">

          ${fmt(d)} %

        </text>

        <text x="170" y="145"
          text-anchor="middle"
          font-size="13"
          fill="white">

          Disponibilité

        </text>

        <text x="50" y="180"
          fill="#94a3b8"
          font-size="12"
          text-anchor="middle">

          0 %

        </text>

        <text x="290" y="180"
          fill="#94a3b8"
          font-size="12"
          text-anchor="middle">

          100 %

        </text>

      `;
    }

    ['tf', 'n', 'tr'].forEach((id) => {
      get(id).oninput = actualiser;
    });

    get('reset').onclick = () => {
      get('tf').value = 1000;

      get('n').value = 5;

      get('tr').value = 20;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     ARBRE DE DIAGNOSTIC
     ================================= */

  function arbre() {
    let etape = 'depart';

    const historique = [];

    const noeuds = {
      depart: {
        question: 'Le récepteur virtuel fonctionne-t-il ?',

        oui: 'normal',

        non: 'alimentation',
      },

      alimentation: {
        question:
          'Une alimentation est-elle indiquée dans les données simulées ?',

        oui: 'protection',

        non: 'absence',
      },

      protection: {
        question: 'La protection est-elle indiquée disponible ?',

        oui: 'commande',

        non: 'declenchement',
      },

      commande: {
        question: 'La commande de marche est-elle présente ?',

        oui: 'recepteur',

        non: 'defautCommande',
      },

      recepteur: {
        question: 'Un défaut interne du récepteur est-il signalé ?',

        oui: 'defautRecepteur',

        non: 'inconnu',
      },

      normal: {
        resultat: 'Fonctionnement normal dans le scénario.',
      },

      absence: {
        resultat: 'Hypothèse : absence d’alimentation.',
      },

      declenchement: {
        resultat:
          'Hypothèse : protection ouverte. La cause reste à identifier.',
      },

      defautCommande: {
        resultat: 'Hypothèse : défaut du circuit de commande.',
      },

      defautRecepteur: {
        resultat: 'Hypothèse : défaillance du récepteur.',
      },

      inconnu: {
        resultat: 'Données insuffisantes pour conclure.',
      },
    };

    page(
      'Arbre de diagnostic',
      `

      <p>

        Répondez à partir des informations
        d'un scénario fictif.

      </p>

      <div id="historique"></div>

      <div class="resultat" id="question"></div>

      ${bouton('oui', 'OUI')}

      ${bouton('non', 'NON')}

      ${bouton('reset', 'Nouveau diagnostic')}

    `
    );

    function actualiser() {
      const n = noeuds[etape];

      get('historique').innerHTML = historique
        .map(
          (t) => `

          <div style="
            background:#192b44;
            padding:12px;
            margin:8px 0;
            border-radius:8px;
          ">

            ${t}

          </div>

        `
        )
        .join('');

      get('question').textContent = n.question || n.resultat;

      get('oui').disabled = !n.question;

      get('non').disabled = !n.question;
    }

    function repondre(rep) {
      const n = noeuds[etape];

      if (!n.question) return;

      historique.push(n.question + ' → ' + rep.toUpperCase());

      etape = n[rep];

      actualiser();
    }

    get('oui').onclick = () => repondre('oui');

    get('non').onclick = () => repondre('non');

    get('reset').onclick = () => {
      etape = 'depart';

      historique.length = 0;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     RAPPORT DE MAINTENANCE
     ================================= */

  function rapport() {
    const champs = [
      ['date', 'Date de l’intervention', 'date'],

      ['technicien', 'Nom du technicien', 'text'],

      ['equipement', 'Équipement concerné', 'text'],

      ['reference', 'Référence de l’équipement', 'text'],

      ['duree', 'Durée d’intervention (h)', 'number'],
    ];

    const textes = [
      ['symptome', 'Symptômes constatés'],

      ['cause', 'Cause identifiée ou hypothèses'],

      ['action', 'Actions réalisées'],

      ['pieces', 'Pièces et matériels utilisés'],

      ['controle', 'Résultats des contrôles'],

      ['observation', 'Observations complémentaires'],
    ];

    page(
      'Rapport de maintenance',
      `

      <div id="rapportMaintenance">

        <h2>Fiche d'intervention</h2>

        ${champs
          .map(
            ([id, nom, type]) => `

          <label for="${id}">
            ${nom}
          </label>

          <input id="${id}"
            type="${type}"
            ${type === 'number' ? 'min="0" step="any"' : ''}>

        `
          )
          .join('')}

        <label for="nature">
          Type de maintenance
        </label>

        <select id="nature">

          <option>Préventive</option>

          <option>Corrective</option>

          <option>Conditionnelle</option>

        </select>

        ${textes
          .map(
            ([id, nom]) => `

          <label for="${id}">
            ${nom}
          </label>

          <textarea id="${id}"
            rows="4"
            style="
              width:100%;
              box-sizing:border-box;
              background:#192b44;
              color:white;
              border:1px solid #304a69;
              border-radius:8px;
              padding:12px;
              margin:8px 0 15px;
            ">
          </textarea>

        `
          )
          .join('')}

        <label for="etatFinal">
          État final déclaré
        </label>

        <select id="etatFinal">

          <option>À contrôler</option>

          <option>En attente de validation</option>

          <option>Intervention terminée</option>

        </select>

      </div>

      ${bouton('imprimer', 'Imprimer le rapport')}

      ${bouton('telecharger', 'Télécharger le rapport TXT')}

      ${bouton('reset', 'Effacer le formulaire')}

      <div id="messageRapport"></div>

      <p class="note">

        Fiche locale. Les données ne sont
        pas enregistrées automatiquement.

      </p>

    `
    );

    get('date').value = new Date().toLocaleDateString('sv-SE');

    function contenuRapport() {
      const lignes = [
        'ELECTROTECH PRO',

        'RAPPORT DE MAINTENANCE',

        '========================',

        '',
      ];

      champs.forEach(([id, nom]) => {
        lignes.push(nom + ' : ' + get(id).value);
      });

      lignes.push(
        'Type : ' + get('nature').value,

        ''
      );

      textes.forEach(([id, nom]) => {
        lignes.push(
          nom,

          get(id).value.trim() || 'Non renseigné',

          ''
        );
      });

      lignes.push(
        'État final : ' + get('etatFinal').value,

        '',

        'Document pédagogique.'
      );

      return lignes.join('\n');
    }

    get('imprimer').onclick = () => {
      const fenetre = window.open(
        '',

        '_blank'
      );

      if (!fenetre) {
        get('messageRapport').textContent =
          'Fenêtre bloquée. Utilisez le téléchargement TXT.';

        return;
      }

      fenetre.document.title = 'Rapport de maintenance';

      const pre = fenetre.document.createElement('pre');

      pre.style.whiteSpace = 'pre-wrap';

      pre.style.overflowWrap = 'anywhere';

      pre.style.fontFamily = 'Arial, sans-serif';

      pre.style.lineHeight = '1.6';

      pre.textContent = contenuRapport();

      fenetre.document.body.appendChild(pre);

      fenetre.focus();

      fenetre.print();
    };

    get('telecharger').onclick = () => {
      const blob = new Blob(
        [contenuRapport()],

        { type: 'text/plain;charset=utf-8' }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');

      a.href = url;

      a.download = 'rapport-maintenance.txt';

      document.body.appendChild(a);

      a.click();

      a.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      get('messageRapport').textContent = 'Téléchargement demandé.';
    };

    get('reset').onclick = () => {
      if (!window.confirm('Effacer le rapport ?')) return;

      champs.forEach(([id]) => {
        get(id).value = '';
      });

      textes.forEach(([id]) => {
        get(id).value = '';
      });

      get('nature').selectedIndex = 0;

      get('etatFinal').selectedIndex = 0;

      get('date').value = new Date().toLocaleDateString('sv-SE');

      get('messageRapport').textContent = '';
    };
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
