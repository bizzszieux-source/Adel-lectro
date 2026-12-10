export function ouvrirEnergies(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumSignificantDigits: 7,
    });

  /* =================================
     CONFIGURATION DES CALCULATEURS
     ================================= */

  const calculs = [
    {
      nom: 'Dimensionnement photovoltaïque',
      icone: '☀️',
      formule: 'Pc = E / (H × PR)',
      champs: [
        ['Énergie journalière souhaitée (kWh)', 15, 0.001],
        ['Heures de soleil équivalentes (h/j)', 4, 0.001, 24],
        ['Ratio de performance PR (%)', 80, 0.001, 100],
        ['Puissance unitaire du panneau (Wc)', 450, 1],
      ],
      calcul: ([e, h, pr, p]) => {
        const pc = e / ((h * pr) / 100);
        const n = Math.ceil((pc * 1000) / p);

        return [
          ['Puissance crête théorique', pc, 'kWc'],
          ['Nombre de panneaux', n, ''],
          ['Puissance crête installée', (n * p) / 1000, 'kWc'],
          [
            'Production journalière estimée',
            (((n * p) / 1000) * h * pr) / 100,
            'kWh',
          ],
        ];
      },
      note: `
        Estimation énergétique simplifiée.
        Ne garantit pas la couverture instantanée
        des besoins ni la compatibilité électrique
        des équipements.
      `,
    },

    {
      nom: 'Production journalière',
      icone: '🌞',
      formule: 'Ej = Pc × H × PR',
      champs: [
        ['Puissance installée (kWc)', 4.5, 0],
        ['Heures de soleil équivalentes (h/j)', 4, 0, 24],
        ['Ratio de performance (%)', 80, 0, 100],
      ],
      calcul: ([p, h, pr]) => [
        ['Production journalière', (p * h * pr) / 100, 'kWh/j'],
        [
          'Production annuelle extrapolée',
          ((p * h * pr) / 100) * 365,
          'kWh/an',
        ],
      ],
      note: `
        Les heures de soleil équivalentes
        représentent une irradiation rapportée
        à une puissance surfacique de référence.
      `,
    },

    {
      nom: 'Production annuelle',
      icone: '📅',
      formule: 'E = Pc × H annuel × PR',
      champs: [
        ['Puissance installée (kWc)', 4.5, 0],
        ['Heures équivalentes annuelles', 1200, 0, 8784],
        ['Ratio de performance (%)', 80, 0, 100],
      ],
      calcul: ([p, h, pr]) => {
        const e = (p * h * pr) / 100;

        return [
          ['Production annuelle', e, 'kWh/an'],
          ['Production mensuelle moyenne', e / 12, 'kWh'],
          ['Production journalière moyenne', e / 365, 'kWh'],
        ];
      },
      note: `
        Modèle annuel moyen sur 365 jours.
        Les variations saisonnières ne sont
        pas représentées.
      `,
    },

    {
      nom: 'Panneaux en série',
      icone: '🔗',
      formule: 'Utot = N × U ; I = Imodule',
      champs: [
        ['Nombre de panneaux', 8, 1, 10000],
        ['Tension au MPP Vmp (V)', 35, 0.001],
        ['Courant au MPP Imp (A)', 12, 0.001],
        ['Tension à vide Voc (V)', 42, 0.001],
      ],
      controle: (v) => Number.isInteger(v[0]) && v[3] >= v[1],
      calcul: ([n, u, i, voc]) => [
        ['Tension au MPP', n * u, 'V'],
        ['Courant au MPP', i, 'A'],
        ['Tension à vide de la chaîne', n * voc, 'V'],
        ['Puissance au MPP', n * u * i, 'W'],
      ],
      note: `
        Panneaux identiques dans des conditions
        identiques. La tension à vide réelle
        dépend notamment de la température.
        Vérification de compatibilité indispensable.
      `,
    },

    {
      nom: 'Panneaux en parallèle',
      icone: '🔀',
      formule: 'Itot = N × I ; U = Umodule',
      champs: [
        ['Nombre de panneaux', 4, 1, 10000],
        ['Tension au MPP Vmp (V)', 35, 0.001],
        ['Courant au MPP Imp (A)', 12, 0.001],
        ['Courant de court-circuit Isc (A)', 13, 0.001],
      ],
      controle: (v) => Number.isInteger(v[0]) && v[3] >= v[2],
      calcul: ([n, u, i, isc]) => [
        ['Tension au MPP', u, 'V'],
        ['Courant total au MPP', n * i, 'A'],
        ['Courant de court-circuit théorique', n * isc, 'A'],
        ['Puissance au MPP', n * u * i, 'W'],
      ],
      note: `
        Association idéale de modules identiques.
        Les protections et courants inverses
        doivent faire l'objet d'une étude distincte.
      `,
    },

    {
      nom: 'Association série-parallèle',
      icone: '📐',
      formule: 'U = Ns × Vmp ; I = Np × Imp',
      champs: [
        ['Modules par chaîne Ns', 8, 1, 1000],
        ['Nombre de chaînes Np', 2, 1, 1000],
        ['Tension Vmp (V)', 35, 0.001],
        ['Courant Imp (A)', 12, 0.001],
        ['Tension Voc (V)', 42, 0.001],
        ['Courant Isc (A)', 13, 0.001],
      ],
      controle: (v) =>
        Number.isInteger(v[0]) &&
        Number.isInteger(v[1]) &&
        v[4] >= v[2] &&
        v[5] >= v[3],
      calcul: ([ns, np, u, i, voc, isc]) => [
        ['Nombre total de modules', ns * np, ''],
        ['Tension au MPP', ns * u, 'V'],
        ['Courant au MPP', np * i, 'A'],
        ['Tension à vide théorique', ns * voc, 'V'],
        ['Courant de court-circuit théorique', np * isc, 'A'],
        ['Puissance au MPP', (ns * np * u * i) / 1000, 'kW'],
      ],
      graphique: 'panneaux',
      note: `
        Modèle électrique idéal, sans ombrage,
        dispersion des modules ni correction
        de température.
      `,
    },

    {
      nom: 'Dimensionnement des batteries',
      icone: '🔋',
      formule: 'C = E × 1000 / (U × DoD × η)',
      champs: [
        ['Énergie consommée par jour (kWh)', 5, 0.001],
        ['Nombre de jours d’autonomie', 2, 0.001],
        ['Tension nominale du parc (V)', 48, 0.001],
        ['Profondeur de décharge DoD (%)', 80, 0.001, 100],
        ['Rendement global (%)', 95, 0.001, 100],
      ],
      calcul: ([e, j, u, dod, eta]) => {
        const energie = e * j;

        const en = energie / (((dod / 100) * eta) / 100);

        return [
          ['Énergie utile nécessaire', energie, 'kWh'],
          ['Énergie nominale du parc', en, 'kWh'],
          ['Capacité nominale théorique', (en * 1000) / u, 'Ah'],
        ];
      },
      note: `
        Estimation à partir du bilan énergétique.
        Les limites du BMS, les courants admissibles,
        le vieillissement et la température
        ne sont pas pris en compte.
      `,
    },

    {
      nom: 'Autonomie des batteries',
      icone: '🔋',
      formule: 't = U × C × DoD × η / P',
      champs: [
        ['Tension nominale (V)', 48, 0.001],
        ['Capacité nominale (Ah)', 200, 0.001],
        ['Profondeur de décharge (%)', 80, 0, 100],
        ['Rendement de restitution (%)', 95, 0.001, 100],
        ['Puissance consommée (W)', 1000, 0.001],
      ],
      calcul: ([u, c, dod, eta, p]) => {
        const en = (u * c) / 1000;

        const eu = (((en * dod) / 100) * eta) / 100;

        return [
          ['Énergie nominale', en, 'kWh'],
          ['Énergie disponible après pertes', eu, 'kWh'],
          ['Autonomie théorique', (eu * 1000) / p, 'h'],
          ['Courant moyen côté batterie', p / ((u * eta) / 100), 'A'],
        ];
      },
      graphique: 'batterie',
      note: `
        Fonctionnement supposé à puissance
        et tension constantes.
        L'autonomie réelle peut être différente.
      `,
    },

    {
      nom: 'Onduleur DC/AC',
      icone: '🔌',
      formule: 'Pdc = Pac / η',
      champs: [
        ['Puissance active de sortie (W)', 2000, 0],
        ['Tension continue d’entrée (V)', 48, 0.001],
        ['Rendement (%)', 95, 0.001, 100],
        ['Tension alternative de sortie (V)', 230, 0.001],
        ['Facteur de puissance', 0.9, 0.001, 1],
      ],
      calcul: ([p, u, eta, uac, cos]) => {
        const pdc = p / (eta / 100);

        return [
          ['Puissance continue absorbée', pdc, 'W'],
          ['Courant continu absorbé', pdc / u, 'A'],
          ['Puissance apparente de sortie', p / cos, 'VA'],
          ['Courant alternatif monophasé', p / (uac * cos), 'A'],
          ['Pertes de conversion', pdc - p, 'W'],
        ];
      },
      note: `
        Modèle énergétique en régime permanent.
        Les pointes de puissance, surcharges
        et limites des appareils sont exclues.
      `,
    },

    {
      nom: 'Régulateur MPPT',
      icone: '🎛️',
      formule: 'Psortie = Upv × Ipv × η',
      champs: [
        ['Tension PV au MPP (V)', 100, 0.001],
        ['Courant PV au MPP (A)', 10, 0],
        ['Tension de sortie (V)', 48, 0.001],
        ['Rendement (%)', 97, 0.001, 100],
      ],
      calcul: ([u, i, ub, eta]) => {
        const pe = u * i;

        const ps = (pe * eta) / 100;

        return [
          ['Puissance photovoltaïque', pe, 'W'],
          ['Puissance de sortie estimée', ps, 'W'],
          ['Courant de sortie estimé', ps / ub, 'A'],
          ['Pertes de conversion', pe - ps, 'W'],
        ];
      },
      note: `
        Bilan énergétique simplifié.
        Ce calcul ne vérifie pas les plages MPPT
        ni les limites de tension et de courant
        du régulateur.
      `,
    },

    {
      nom: 'Production éolienne',
      icone: '🌬️',
      formule: 'P = ½ × ρ × A × v³ × Cp × η',
      champs: [
        ['Diamètre du rotor (m)', 3, 0.001],
        ['Vitesse du vent (m/s)', 8, 0],
        ['Masse volumique de l’air (kg/m³)', 1.225, 0.001],
        ['Coefficient de puissance Cp', 0.35, 0, 0.59259],
        ['Rendement de conversion (%)', 90, 0, 100],
        ['Durée à cette vitesse (h)', 5, 0, 24],
      ],
      calcul: ([d, v, rho, cp, eta, t]) => {
        const a = (Math.PI * d * d) / 4;

        const pvent = 0.5 * rho * a * v ** 3;

        const pm = pvent * cp;

        const pe = (pm * eta) / 100;

        return [
          ['Surface balayée', a, 'm²'],
          ['Puissance du vent', pvent, 'W'],
          ['Puissance mécanique captée', pm, 'W'],
          ['Puissance électrique théorique', pe, 'W'],
          ['Énergie sur la durée indiquée', (pe * t) / 1000, 'kWh'],
        ];
      },
      note: `
        Modèle à vitesse de vent constante.
        La courbe de puissance, le démarrage,
        la limitation nominale et l'arrêt
        de sécurité de l'éolienne sont ignorés.
      `,
    },

    {
      nom: 'Autoconsommation',
      icone: '🏠',
      formule: 'Tac = Eac / Eprod × 100',
      champs: [
        ['Énergie produite (kWh)', 5000, 0.001],
        ['Énergie produite et consommée sur place (kWh)', 3500, 0],
        ['Consommation totale (kWh)', 6000, 0.001],
      ],
      controle: ([ep, ea, ec]) => ea <= ep && ea <= ec,
      calcul: ([ep, ea, ec]) => [
        ['Taux d’autoconsommation', (ea / ep) * 100, '%'],
        ['Énergie non autoconsommée', ep - ea, 'kWh'],
        ['Énergie consommée d’origine extérieure', ec - ea, 'kWh'],
      ],
      graphique: 'autoconso',
      note: `
        Toutes les énergies doivent correspondre
        à la même période et au même périmètre.
        Bilan simplifié sans pertes de stockage.
      `,
    },

    {
      nom: 'Autonomie énergétique',
      icone: '⚡',
      formule: 'Taux = Eac / Econs × 100',
      champs: [
        ['Consommation totale (kWh)', 6000, 0.001],
        ['Consommation couverte par la production locale (kWh)', 3500, 0],
      ],
      controle: ([ec, ea]) => ea <= ec,
      calcul: ([ec, ea]) => [
        ['Taux d’autoproduction', (ea / ec) * 100, '%'],
        ['Énergie d’origine extérieure', ec - ea, 'kWh'],
        ['Part extérieure', ((ec - ea) / ec) * 100, '%'],
      ],
      graphique: 'autonomie',
      note: `
        Le taux d'autoproduction ne garantit
        pas une autonomie électrique instantanée
        ni un fonctionnement en site isolé.
      `,
    },

    {
      nom: 'Rentabilité énergétique',
      icone: '💶',
      formule: 'Retour simple = Investissement / Gain annuel',
      champs: [
        ['Investissement initial (€)', 8000, 0],
        ['Énergie autoconsommée par an (kWh)', 3500, 0],
        ['Prix évité de l’électricité (€/kWh)', 0.25, 0],
        ['Énergie vendue par an (kWh)', 1500, 0],
        ['Prix de vente (€/kWh)', 0.08, 0],
        ['Charges annuelles (€)', 100, 0],
      ],
      calcul: ([inv, ea, pa, ev, pv, c]) => {
        const economie = ea * pa;

        const vente = ev * pv;

        const gain = economie + vente - c;

        const resultat = [
          ['Économie annuelle', economie, '€'],
          ['Recettes annuelles', vente, '€'],
          ['Gain annuel net', gain, '€'],
        ];

        if (gain > 0) {
          resultat.push(['Temps de retour simple', inv / gain, 'ans']);
        }

        return resultat;
      },
      note: `
        Si le gain annuel est nul ou négatif,
        aucun temps de retour positif n'est affiché.
        Tarifs fictifs et modifiables.
        Inflation, fiscalité, financement et
        dégradation des équipements non inclus.
      `,
    },
  ];

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>☀️ Énergies renouvelables</h2>

      <p class="description">
        Production, stockage et conversion
        de l'énergie électrique.
      </p>

      <div class="modules">

        ${calculs
          .map(
            (c, i) => `

          <button class="module" data-energie="${i}">

            <span class="icone">${c.icone}</span>

            <h3>${c.nom}</h3>

          </button>

        `
          )
          .join('')}

        <button class="module" id="pwm">

          <span class="icone">📚</span>

          <h3>Régulateur PWM</h3>

        </button>

      </div>

      <p class="note">
        Calculateurs pédagogiques simplifiés.
        Ne constituent pas une étude d'exécution.
      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-energie]').forEach((b) => {
      b.onclick = () => calculateur(Number(b.dataset.energie));
    });

    get('pwm').onclick = fichePWM;
  }

  /* =================================
     CALCULATEUR UNIVERSEL
     ================================= */

  function calculateur(index) {
    const c = calculs[index];

    afficherPage(`

      <button class="btn" id="retour">
        ← Énergies renouvelables
      </button>

      <h2>${c.icone} ${c.nom}</h2>

      <div class="calculateur">

        <div class="formule">
          ${c.formule}
        </div>

        <form id="formEnergie">

          ${c.champs
            .map(
              ([nom, v, min, max], i) => `

            <label for="en${i}">
              ${nom}
            </label>

            <input id="en${i}"
              type="number"
              value="${v}"
              min="${min}"
              ${max !== undefined ? 'max="' + max + '"' : ''}
              step="any"
              required>

          `
            )
            .join('')}

          <button class="btn calculer" type="submit">
            Calculer
          </button>

        </form>

        <div class="resultat" id="resultat"
          aria-live="polite">
        </div>

        ${c.graphique ? '<div id="graphiqueEnergie"></div>' : ''}

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">${c.note}</p>

      </div>

    `);

    const form = get('formEnergie');

    function erreur(message) {
      get('resultat').textContent = message;

      if (c.graphique) {
        get('graphiqueEnergie').innerHTML = '';
      }
    }

    function actualiser() {
      const valeurs = c.champs.map((champ, i) => get('en' + i).valueAsNumber);

      if (!form.checkValidity() || !valeurs.every(Number.isFinite)) {
        erreur('Vérifiez les valeurs saisies.');

        return;
      }

      if (c.controle && !c.controle(valeurs)) {
        erreur('Vérifiez la cohérence des données.');

        return;
      }

      const res = c.calcul(valeurs);

      if (res.some((r) => !Number.isFinite(r[1]))) {
        erreur('Résultat hors limites.');

        return;
      }

      get('resultat').innerHTML = res
        .map(
          ([nom, v, unite]) => `

          <div style="
            padding:12px 0;
            border-bottom:1px solid #304a69;
          ">

            <small style="
              display:block;
              color:#b6c7df;
              font-size:14px;
              font-weight:normal;
            ">

              ${nom}

            </small>

            <strong style="color:#facc15">

              ${fmt(v)} ${unite}

            </strong>

          </div>

        `
        )
        .join('');

      if (c.graphique) {
        dessiner(c.graphique, valeurs);
      }
    }

    get('retour').onclick = menu;

    form.onsubmit = (e) => {
      e.preventDefault();

      actualiser();
    };

    form.addEventListener('input', actualiser);

    get('reset').onclick = () => {
      form.reset();

      actualiser();
    };

    actualiser();
  }

  /* =================================
     GRAPHIQUES PEDAGOGIQUES
     ================================= */

  function dessiner(type, v) {
    if (type === 'batterie') {
      const [u, c, dod, eta] = v;

      const en = (u * c) / 1000;

      const eu = (((en * dod) / 100) * eta) / 100;

      const part = (dod * eta) / 100;

      get('graphiqueEnergie').innerHTML = `

        <h3>Bilan de stockage</h3>

        <svg viewBox="0 0 340 145"
          width="100%">

          <rect x="25" y="15"
            width="270" height="100"
            rx="10"
            fill="#192b44"
            stroke="#94a3b8"
            stroke-width="3"/>

          <rect x="295" y="45"
            width="17" height="40"
            rx="3"
            fill="#94a3b8"/>

          <rect x="38" y="28"
            width="${(244 * part) / 100}"
            height="74"
            rx="5"
            fill="#4ade80"/>

          <text x="160" y="70"
            text-anchor="middle"
            font-size="19"
            fill="white"
            stroke="#0b1220"
            stroke-width="0.5">

            ${fmt(eu)} kWh utiles

          </text>

          <text x="160" y="137"
            text-anchor="middle"
            font-size="13"
            fill="#facc15">

            ${fmt(en)} kWh nominaux

          </text>

        </svg>

        <p>
          Part d'énergie disponible après pertes :
          ${fmt(part)} %
        </p>

      `;
    }

    if (type === 'autoconso' || type === 'autonomie') {
      const total = v[0];

      const utile = v[1];

      const taux = (utile / total) * 100;

      const nom =
        type === 'autoconso'
          ? 'Production autoconsommée'
          : 'Consommation couverte localement';

      get('graphiqueEnergie').innerHTML = `

        <h3>Bilan énergétique</h3>

        <div style="
          display:flex;
          height:32px;
          width:100%;
          border-radius:8px;
          overflow:hidden;
          background:#304a69;
          margin:20px 0;
        ">

          <div style="
            background:#4ade80;
            width:${taux}%;
          "></div>

        </div>

        <p style="color:#4ade80">

          ● ${nom} : ${fmt(taux)} %

        </p>

        <p style="color:#94a3b8">

          ● Part restante :
          ${fmt(100 - taux)} %

        </p>

      `;
    }

    if (type === 'panneaux') {
      const ns = v[0];

      const np = v[1];

      const colonnes = Math.min(ns, 6);

      const lignes = Math.min(np, 4);

      let svg = '';

      for (let r = 0; r < lignes; r++) {
        for (let c = 0; c < colonnes; c++) {
          const x = 20 + c * 50;

          const y = 20 + r * 48;

          svg += `

            <rect x="${x}" y="${y}"
              width="42" height="36"
              rx="2"
              fill="#17457c"
              stroke="#60a5fa"/>

            <path d="M${x + 21} ${y}
              V${y + 36}
              M${x} ${y + 18}
              H${x + 42}"
              stroke="#93c5fd"
              fill="none"/>

          `;
        }
      }

      get('graphiqueEnergie').innerHTML = `

        <h3>Organisation du champ photovoltaïque</h3>

        <svg viewBox="0 0 340 230"
          width="100%">

          ${svg}

        </svg>

        <p style="color:#facc15">

          ${ns} modules par chaîne
          × ${np} chaînes

        </p>

        <p>
          Nombre total : ${ns * np} modules
        </p>

        <p class="note">
          Représentation conceptuelle.
          Le dessin est limité à 6 colonnes
          et 4 lignes pour rester lisible.
          Il ne représente pas un plan de câblage.
        </p>

      `;
    }
  }

  /* =================================
     FICHE PEDAGOGIQUE PWM
     ================================= */

  function fichePWM() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Énergies renouvelables
      </button>

      <h2>Régulateurs PWM et MPPT</h2>

      <div class="calculateur">

        <h3>Régulateur PWM</h3>

        <p>
          PWM signifie modulation de largeur
          d'impulsion.
          Le régulateur commande la charge
          de la batterie par commutation.
        </p>

        <h3>Régulateur MPPT</h3>

        <p>
          MPPT signifie recherche du point
          de puissance maximale.
          Le convertisseur adapte le point
          de fonctionnement photovoltaïque.
        </p>

        <svg viewBox="0 0 340 250"
          width="100%">

          <rect x="20" y="20"
            width="300" height="65"
            rx="6"
            fill="#17457c"
            stroke="#60a5fa"/>

          <text x="170" y="58"
            text-anchor="middle"
            fill="white">

            Champ photovoltaïque

          </text>

          <path d="M170 85 V110"
            stroke="#facc15"
            stroke-width="3"/>

          <rect x="75" y="110"
            width="190" height="55"
            rx="6"
            fill="#192b44"
            stroke="#facc15"/>

          <text x="170" y="143"
            fill="white"
            text-anchor="middle">

            Régulateur de charge

          </text>

          <path d="M170 165 V185"
            stroke="#4ade80"
            stroke-width="3"/>

          <rect x="95" y="185"
            width="150" height="45"
            rx="6"
            fill="#166534"
            stroke="#4ade80"/>

          <text x="170" y="213"
            fill="white"
            text-anchor="middle">

            Batterie

          </text>

        </svg>

        <h3>Comparaison</h3>

        <table style="
          width:100%;
          border-collapse:collapse;
          text-align:left;
          line-height:1.6;
        ">

          <tr>
            <th>Critère</th>
            <th>PWM</th>
            <th>MPPT</th>
          </tr>

          <tr>
            <td>Principe</td>
            <td>Commutation</td>
            <td>Conversion DC/DC et suivi du MPP</td>
          </tr>

          <tr>
            <td>Tension PV en charge</td>
            <td>Proche de celle de la batterie</td>
            <td>Adaptée au point de puissance maximale</td>
          </tr>

          <tr>
            <td>Complexité</td>
            <td>Généralement faible</td>
            <td>Généralement supérieure</td>
          </tr>

          <tr>
            <td>Exploitation du champ PV</td>
            <td>Dépend de l'adaptation des tensions</td>
            <td>Optimisation du point de fonctionnement</td>
          </tr>

        </table>

        <p class="note">
          Le choix réel dépend des caractéristiques
          des modules, des batteries, des conditions
          de fonctionnement et du fabricant.
        </p>

      </div>

    `);

    get('retour').onclick = menu;
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
