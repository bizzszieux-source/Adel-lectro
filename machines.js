export function ouvrirMachines(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumSignificantDigits: 8,
    });

  /* =================================
     CONFIGURATION DES CALCULATEURS
     ================================= */

  const calculs = [
    {
      nom: 'Moteur asynchrone',
      icone: '⚙️',
      formule: 'ns = 120 × f / Np',
      champs: [
        ['Fréquence f (Hz)', 50, 0.001],
        ['Nombre de pôles Np', 4, 2],
        ['Vitesse du rotor n (tr/min)', 1440, 0],
      ],
      controle: (v) =>
        Number.isInteger(v[1]) && v[1] % 2 === 0 && v[2] <= (120 * v[0]) / v[1],
      calcul: (v) => {
        const ns = (120 * v[0]) / v[1];
        const g = (ns - v[2]) / ns;
        const fr = g * v[0];

        return [
          ['Vitesse de synchronisme', ns, 'tr/min'],
          ['Vitesse rotorique', v[2], 'tr/min'],
          ['Glissement', g * 100, '%'],
          ['Fréquence rotorique', fr, 'Hz'],
        ];
      },
      note: `
        Fonctionnement moteur entre l'arrêt
        et la vitesse de synchronisme.
        Le nombre de pôles doit être pair.
        g = (ns − n) / ns.
      `,
    },

    {
      nom: 'Moteur synchrone',
      icone: '🔄',
      formule: 'n = 120 × f / Np',
      champs: [
        ['Fréquence f (Hz)', 50, 0.001],
        ['Nombre de pôles Np', 4, 2],
      ],
      controle: (v) => Number.isInteger(v[1]) && v[1] % 2 === 0,
      calcul: (v) => [
        ['Vitesse de rotation', (120 * v[0]) / v[1], 'tr/min'],
        ['Nombre de paires de pôles', v[1] / 2, ''],
      ],
      note: `
        En régime synchrone établi,
        la vitesse du rotor est égale
        à la vitesse du champ tournant.
      `,
    },

    {
      nom: 'Couple mécanique',
      icone: '🔧',
      formule: 'C = Pu / ω',
      champs: [
        ['Puissance utile Pu (kW)', 7.5, 0],
        ['Vitesse n (tr/min)', 1440, 0.001],
      ],
      calcul: (v) => {
        const omega = (2 * Math.PI * v[1]) / 60;
        const couple = (v[0] * 1000) / omega;

        return [
          ['Vitesse angulaire', omega, 'rad/s'],
          ['Couple mécanique utile', couple, 'N·m'],
        ];
      },
      note: `
        Formule pratique :
        C ≈ 9550 × P(kW) / n(tr/min).
        Valable à vitesse non nulle.
      `,
    },

    {
      nom: 'Bilan des puissances',
      icone: '📊',
      formule: 'Pa = Pu / η',
      champs: [
        ['Puissance utile Pu (kW)', 7.5, 0],
        ['Rendement η (%)', 90, 0.001, 100],
      ],
      calcul: (v) => {
        const eta = v[1] / 100;
        const pa = v[0] / eta;
        const pertes = pa - v[0];

        return [
          ['Puissance absorbée', pa, 'kW'],
          ['Puissance utile', v[0], 'kW'],
          ['Pertes totales', pertes, 'kW'],
        ];
      },
      note: 'Pa = Pu + pertes totales.',
      graphique: true,
    },

    {
      nom: 'Rendement',
      icone: '📈',
      formule: 'η = Pu / Pa × 100',
      champs: [
        ['Puissance absorbée Pa (kW)', 10, 0.001],
        ['Puissance utile Pu (kW)', 9, 0],
      ],
      controle: (v) => v[1] <= v[0],
      calcul: (v) => [
        ['Rendement', (100 * v[1]) / v[0], '%'],
        ['Pertes totales', v[0] - v[1], 'kW'],
      ],
      note: `
        Les deux puissances doivent être
        exprimées dans la même unité.
      `,
    },

    {
      nom: 'Transformateur monophasé',
      icone: '🔌',
      formule: 'm = N2 / N1 = U2 / U1',
      champs: [
        ['Tension primaire U1 (V)', 230, 0.001],
        ['Nombre de spires N1', 1000, 1],
        ['Nombre de spires N2', 104, 1],
        ['Puissance apparente S (VA)', 100, 0],
      ],
      controle: (v) => Number.isInteger(v[1]) && Number.isInteger(v[2]),
      calcul: (v) => {
        const m = v[2] / v[1];
        const u2 = v[0] * m;

        return [
          ['Rapport de transformation', m, ''],
          ['Tension secondaire', u2, 'V'],
          ['Courant primaire', v[3] / v[0], 'A'],
          ['Courant secondaire', v[3] / u2, 'A'],
        ];
      },
      note: `
        Transformateur idéal.
        Les pertes et la chute de tension
        interne sont négligées.
      `,
    },

    {
      nom: 'Transformateur triphasé',
      icone: '⚡',
      formule: 'I = S / (√3 × U)',
      champs: [
        ['Puissance nominale S (kVA)', 100, 0.001],
        ['Tension composée primaire (V)', 20000, 0.001],
        ['Tension composée secondaire (V)', 400, 0.001],
      ],
      calcul: (v) => {
        const s = v[0] * 1000;

        return [
          ['Courant nominal primaire', s / (Math.sqrt(3) * v[1]), 'A'],

          ['Courant nominal secondaire', s / (Math.sqrt(3) * v[2]), 'A'],

          ['Rapport des tensions composées', v[2] / v[1], ''],
        ];
      },
      note: `
        Régime triphasé équilibré.
        Le rapport des tensions composées
        ne correspond pas nécessairement
        au rapport des nombres de spires :
        il dépend des couplages.
      `,
    },

    {
      nom: 'Moteur à courant continu',
      icone: '🔋',
      formule: 'E = U − Ra × Ia',
      champs: [
        ['Tension induit U (V)', 220, 0],
        ['Courant induit Ia (A)', 10, 0],
        ['Résistance induit Ra (Ω)', 2, 0],
      ],
      controle: (v) => v[0] >= v[1] * v[2],
      calcul: (v) => {
        const e = v[0] - v[1] * v[2];

        return [
          ['Force contre-électromotrice', e, 'V'],
          ['Puissance absorbée par induit', v[0] * v[1], 'W'],
          ['Pertes Joule induit', v[2] * v[1] ** 2, 'W'],
          ['Puissance électromagnétique', e * v[1], 'W'],
        ];
      },
      note: `
        Modèle simplifié en fonctionnement moteur.
        Chute aux balais et pertes mécaniques
        négligées. Excitation non comprise.
      `,
    },

    {
      nom: 'Alternateur',
      icone: '💡',
      formule: 'f = Np × n / 120',
      champs: [
        ['Vitesse n (tr/min)', 1500, 0],
        ['Nombre de pôles Np', 4, 2],
      ],
      controle: (v) => Number.isInteger(v[1]) && v[1] % 2 === 0,
      calcul: (v) => [['Fréquence électrique', (v[0] * v[1]) / 120, 'Hz']],
      note: `
        La fréquence dépend de la vitesse
        mécanique et du nombre de pôles.
      `,
    },

    {
      nom: 'Variateur de fréquence',
      icone: '🎛️',
      formule: 'ns = 120 × f / Np',
      champs: [
        ['Fréquence de sortie (Hz)', 35, 0],
        ['Nombre de pôles', 4, 2],
        ['Glissement supposé (%)', 4, 0, 100],
      ],
      controle: (v) => Number.isInteger(v[1]) && v[1] % 2 === 0,
      calcul: (v) => {
        const ns = (120 * v[0]) / v[1];

        return [
          ['Vitesse de synchronisme', ns, 'tr/min'],
          ['Vitesse rotorique estimée', ns * (1 - v[2] / 100), 'tr/min'],
        ];
      },
      note: `
        Estimation théorique avec glissement imposé.
        Ce calcul ne définit pas les paramètres
        de fonctionnement admissibles du moteur
        ni du variateur.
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

      <h2>⚙️ Machines électriques</h2>

      <p class="description">
        Moteurs, transformateurs et alternateurs.
      </p>

      <div class="modules">

        ${calculs
          .map(
            (c, i) => `

          <button class="module" data-machine="${i}">
            <span class="icone">${c.icone}</span>
            <h3>${c.nom}</h3>
          </button>

        `
          )
          .join('')}

        <button class="module" id="plaque">
          <span class="icone">📋</span>
          <h3>Plaque signalétique</h3>
        </button>

        <button class="module" id="demarrage">
          <span class="icone">🚀</span>
          <h3>Démarrage des moteurs</h3>
        </button>

        <button class="module" id="caracteristiques">
          <span class="icone">📉</span>
          <h3>Caractéristiques couple-vitesse</h3>
        </button>

      </div>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-machine]').forEach((b) => {
      b.onclick = () => calculateur(Number(b.dataset.machine));
    });

    get('plaque').onclick = plaque;

    get('demarrage').onclick = demarrage;

    get('caracteristiques').onclick = caracteristiques;
  }

  /* =================================
     CALCULATEUR UNIVERSEL
     ================================= */

  function calculateur(index) {
    const c = calculs[index];

    afficherPage(`

      <button class="btn" id="retour">
        ← Machines électriques
      </button>

      <h2>${c.icone} ${c.nom}</h2>

      <div class="calculateur">

        <div class="formule">
          ${c.formule}
        </div>

        <form id="formMachine">

          ${c.champs
            .map(
              ([nom, valeur, min, max], i) => `

            <label for="machine${i}">
              ${nom}
            </label>

            <input id="machine${i}"
              type="number"
              value="${valeur}"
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

        ${c.graphique ? '<div id="bilanGraphique"></div>' : ''}

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">${c.note}</p>

      </div>

    `);

    const form = get('formMachine');

    function erreur(message) {
      get('resultat').textContent = message;

      if (c.graphique) {
        get('bilanGraphique').innerHTML = '';
      }
    }

    function calculer() {
      const valeurs = c.champs.map(
        (champ, i) => get('machine' + i).valueAsNumber
      );

      if (!form.checkValidity() || !valeurs.every(Number.isFinite)) {
        erreur('Vérifiez les valeurs saisies.');
        return;
      }

      if (c.controle && !c.controle(valeurs)) {
        erreur('Vérifiez la cohérence des données.');
        return;
      }

      const resultats = c.calcul(valeurs);

      if (resultats.some((r) => !Number.isFinite(r[1]))) {
        erreur('Résultat hors limites.');
        return;
      }

      get('resultat').innerHTML = resultats
        .map(
          ([nom, valeur, unite]) => `

          <div style="padding:10px 0">

            <small style="
              display:block;
              color:#b6c7df;
              font-size:14px;
              font-weight:normal;
            ">
              ${nom}
            </small>

            <strong style="color:#facc15">
              ${fmt(valeur)} ${unite}
            </strong>

          </div>

        `
        )
        .join('');

      if (c.graphique) {
        dessinerBilan(valeurs[0], valeurs[1]);
      }
    }

    get('retour').onclick = menu;

    form.onsubmit = (e) => {
      e.preventDefault();
      calculer();
    };

    form.addEventListener('input', calculer);

    get('reset').onclick = () => {
      form.reset();
      calculer();
    };

    calculer();
  }

  /* =================================
     BILAN GRAPHIQUE DES PUISSANCES
     ================================= */

  function dessinerBilan(pu, eta) {
    if (pu === 0) {
      get('bilanGraphique').innerHTML = '<p>Puissance nulle</p>';

      return;
    }

    get('bilanGraphique').innerHTML = `

      <h3>Bilan énergétique</h3>

      <div style="
        display:flex;
        width:100%;
        height:35px;
        border-radius:8px;
        overflow:hidden;
        margin:20px 0;
      ">

        <div style="
          width:${eta}%;
          background:#16a34a;
        "></div>

        <div style="
          width:${100 - eta}%;
          background:#f97316;
        "></div>

      </div>

      <p style="color:#4ade80">
        ● Puissance utile : ${fmt(eta)} %
      </p>

      <p style="color:#fb923c">
        ● Pertes : ${fmt(100 - eta)} %
      </p>

    `;
  }

  /* =================================
     FICHE PLAQUE SIGNALETIQUE
     ================================= */

  function plaque() {
    fiche(
      'Plaque signalétique',
      `

      <p>
        Exemple pédagogique de plaque
        d'un moteur asynchrone triphasé.
      </p>

      <div style="
        background:#0b1220;
        border:3px solid #94a3b8;
        border-radius:8px;
        padding:15px;
        text-align:center;
        font-family:monospace;
      ">

        <h3>MOTEUR ASYNCHRONE 3~</h3>

        <hr>

        <p>7,5 kW — 50 Hz</p>

        <p>Δ 400 V / Y 690 V</p>

        <p>15 A / 8,7 A</p>

        <p>1440 tr/min</p>

        <p>cos φ = 0,80</p>

        <p>η ≈ 90 %</p>

        <p>IP55 — Classe F</p>

        <p>Service S1</p>

        <hr>

        <small>EXEMPLE PEDAGOGIQUE</small>

      </div>

      <h3>Interprétation</h3>

      <ul>

        <li>
          7,5 kW : puissance mécanique utile.
        </li>

        <li>
          50 Hz : fréquence nominale.
        </li>

        <li>
          400/690 V : tensions nominales
          associées aux couplages indiqués.
        </li>

        <li>
          1440 tr/min : vitesse nominale.
        </li>

        <li>
          Cos φ : facteur de puissance
          en régime sinusoïdal.
        </li>

        <li>
          η : rendement énergétique.
        </li>

        <li>
          IP55 : indice de protection.
        </li>

        <li>
          Classe F : classe thermique
          du système d'isolation.
        </li>

        <li>
          S1 : service continu.
        </li>

      </ul>

      <p class="note">
        Plaque fictive destinée à la formation.
        Toujours consulter la documentation
        du moteur réel.
      </p>

    `
    );
  }

  /* =================================
     FICHE DEMARRAGE MOTEURS
     ================================= */

  function demarrage() {
    fiche(
      'Démarrage des moteurs',
      `

      <h3>1. Démarrage direct</h3>

      <p>
        Alimentation du moteur à sa tension
        nominale. Solution simple, associée
        à un appel de courant important.
      </p>

      <h3>2. Démarrage étoile-triangle</h3>

      <p>
        Réduction de la tension appliquée
        aux enroulements pendant le démarrage,
        sous réserve de compatibilité du moteur
        avec le réseau.
      </p>

      <h3>3. Démarreur progressif</h3>

      <p>
        Augmentation progressive de la tension
        pour réduire les contraintes électriques
        et mécaniques au démarrage.
      </p>

      <h3>4. Variateur de fréquence</h3>

      <p>
        Commande de la fréquence et de la tension
        afin de maîtriser la vitesse et
        le comportement du moteur.
      </p>

      <h3>Critères de comparaison</h3>

      <ul>
        <li>Courant de démarrage.</li>
        <li>Couple de démarrage.</li>
        <li>Type de charge mécanique.</li>
        <li>Contraintes du réseau.</li>
        <li>Besoin de variation de vitesse.</li>
      </ul>

      <p class="note">
        Présentation pédagogique des principes,
        sans procédure de raccordement.
      </p>

    `
    );
  }

  /* =================================
     CARACTERISTIQUE COUPLE-VITESSE
     ================================= */

  function caracteristiques() {
    fiche(
      'Caractéristiques couple-vitesse',
      `

      <h3>Moteur asynchrone</h3>

      <svg viewBox="0 0 340 260" width="100%"
        style="
          background:#0b1220;
          border-radius:10px;
        ">

        <path d="M40 20 V215 H320"
          stroke="#cbd5e1"
          stroke-width="2"
          fill="none"/>

        <text x="15" y="16"
          fill="white" font-size="12">
          C
        </text>

        <text x="310" y="245"
          fill="white" font-size="12">
          n
        </text>

        <path d="
          M40 130
          C100 145 155 85 210 45
          C255 25 280 105 310 215
        "
          fill="none"
          stroke="#facc15"
          stroke-width="4"/>

        <line x1="210" y1="45"
          x2="210" y2="215"
          stroke="#64748b"
          stroke-dasharray="4 4"/>

        <text x="180" y="30"
          fill="#60a5fa" font-size="12">
          Couple maximal
        </text>

        <text x="40" y="235"
          fill="#94a3b8" font-size="12">
          0
        </text>

        <text x="305" y="235"
          fill="#94a3b8" font-size="12">
          ns
        </text>

        <text x="55" y="115"
          fill="#4ade80" font-size="12">
          Démarrage
        </text>

      </svg>

      <h3>Points caractéristiques</h3>

      <ul>

        <li>Couple de démarrage.</li>

        <li>Couple maximal.</li>

        <li>Point de fonctionnement nominal.</li>

        <li>Vitesse de synchronisme.</li>

      </ul>

      <p>
        Le point de fonctionnement dépend
        de l'intersection entre la caractéristique
        du moteur et celle de la charge mécanique.
      </p>

      <p class="note">
        Courbe qualitative illustrative.
        Elle ne représente pas un moteur réel
        ni un modèle physique calculé.
      </p>

    `
    );
  }

  /* =================================
     AFFICHAGE DES FICHES
     ================================= */

  function fiche(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Machines électriques
      </button>

      <h2>📚 ${titre}</h2>

      <div class="calculateur"
        style="line-height:1.8">

        ${contenu}

      </div>

    `);

    get('retour').onclick = menu;
  }

  menu();
}
