export function ouvrirDimensionnement(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const format = (n) =>
    n.toLocaleString('fr-FR', {
      maximumSignificantDigits: 8,
    });

  /* CONFIGURATION DES CALCULATEURS */

  const calculs = [
    {
      nom: "Courant d'emploi monophasé",
      icone: '⚡',
      formule: 'Ib = P / (U × cos φ × η)',
      champs: [
        ['Puissance utile P (W)', 2000, 0],
        ['Tension U (V)', 230, 0.000001],
        ['Cos φ', 0.8, 0.000001, 1],
        ['Rendement η', 0.9, 0.000001, 1],
      ],
      calcul: (v) => [["Courant d'emploi", v[0] / (v[1] * v[2] * v[3]), 'A']],
      note: 'Si P est la puissance électrique absorbée, saisir η = 1.',
    },

    {
      nom: "Courant d'emploi triphasé",
      icone: '⚙️',
      formule: 'Ib = P / (√3 × U × cos φ × η)',
      champs: [
        ['Puissance utile P (W)', 7500, 0],
        ['Tension composée U (V)', 400, 0.000001],
        ['Cos φ', 0.8, 0.000001, 1],
        ['Rendement η', 0.9, 0.000001, 1],
      ],
      calcul: (v) => [
        ["Courant d'emploi", v[0] / (Math.sqrt(3) * v[1] * v[2] * v[3]), 'A'],
      ],
      note: 'Charge équilibrée. Si P est absorbée, saisir η = 1.',
    },

    {
      nom: 'Chute de tension monophasée',
      icone: '📉',
      formule: 'ΔU ≈ 2 × ρ × L × I × cos φ / S',
      materiau: true,
      champs: [
        ['Tension U (V)', 230, 0.000001],
        ['Courant I (A)', 16, 0],
        ['Longueur aller L (m)', 30, 0],
        ['Section S (mm²)', 2.5, 0.000001],
        ['Cos φ', 1, 0, 1],
      ],
      calcul: (v, rho) => {
        const du = (2 * rho * v[1] * v[2] * v[4]) / v[3];

        return [
          ['Chute de tension', du, 'V'],
          ['Chute relative', (100 * du) / v[0], '%'],
        ];
      },
      note: 'Modèle résistif simplifié. Réactance négligée.',
    },

    {
      nom: 'Chute de tension triphasée',
      icone: '📊',
      formule: 'ΔU ≈ √3 × ρ × L × I × cos φ / S',
      materiau: true,
      champs: [
        ['Tension composée U (V)', 400, 0.000001],
        ['Courant de ligne I (A)', 20, 0],
        ['Longueur aller L (m)', 50, 0],
        ['Section S (mm²)', 4, 0.000001],
        ['Cos φ', 0.8, 0, 1],
      ],
      calcul: (v, rho) => {
        const du = (Math.sqrt(3) * rho * v[1] * v[2] * v[4]) / v[3];

        return [
          ['Chute de tension', du, 'V'],
          ['Chute relative', (100 * du) / v[0], '%'],
        ];
      },
      note: 'Réseau équilibré. Réactance négligée.',
    },

    {
      nom: 'Section théorique des conducteurs',
      icone: '📐',
      formule: 'S ≈ k × ρ × L × I × cos φ / ΔUmax',
      materiau: true,
      reseau: true,
      champs: [
        ['Tension U (V)', 230, 0.000001],
        ['Courant I (A)', 16, 0],
        ['Longueur aller L (m)', 30, 0],
        ['Objectif de chute (%)', 3, 0.000001, 100],
        ['Cos φ', 1, 0.000001, 1],
      ],
      calcul: (v, rho, k) => {
        const dumax = (v[0] * v[3]) / 100;

        const s = (k * rho * v[1] * v[2] * v[4]) / dumax;

        return [
          ['Section minimale théorique', s, 'mm²'],
          ['Objectif de chute', dumax, 'V'],
        ];
      },
      note: 'Critère de chute de tension uniquement. Ne valide pas la section réelle du câble.',
    },

    {
      nom: "Résistance d'un conducteur",
      icone: '🔌',
      formule: 'R = ρ × L / S',
      materiau: true,
      champs: [
        ['Longueur du conducteur (m)', 50, 0],
        ['Section S (mm²)', 2.5, 0.000001],
      ],
      calcul: (v, rho) => [['Résistance', (rho * v[0]) / v[1], 'Ω']],
      note: 'Résistance calculée pour un seul conducteur.',
    },

    {
      nom: 'Pertes par effet Joule',
      icone: '🌡️',
      formule: 'Pj = R × I²',
      champs: [
        ['Résistance totale R (Ω)', 0.5, 0],
        ['Courant I (A)', 16, 0],
      ],
      calcul: (v) => [['Pertes Joule', v[0] * v[1] ** 2, 'W']],
      note: 'La résistance saisie doit correspondre au trajet étudié.',
    },

    {
      nom: "Compensation de l'énergie réactive",
      icone: '🔋',
      formule: 'Qc = P × (tan φ1 − tan φ2)',
      champs: [
        ['Puissance active P (W)', 10000, 0],
        ['Cos φ initial', 0.75, 0.000001, 1],
        ['Cos φ souhaité', 0.95, 0.000001, 1],
      ],
      controle: (v) => v[2] >= v[1],
      calcul: (v) => {
        const phi1 = Math.acos(v[1]);
        const phi2 = Math.acos(v[2]);

        const qc = v[0] * (Math.tan(phi1) - Math.tan(phi2));

        return [
          ['Puissance de compensation', qc, 'var'],
          ['Puissance de compensation', qc / 1000, 'kvar'],
        ];
      },
      note: 'Charge inductive en régime sinusoïdal. Calcul théorique, hors harmoniques et résonances.',
    },
  ];

  /* MENU PRINCIPAL DU MODULE */

  function menu() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>📐 Dimensionnement électrique</h2>

      <p class="description">
        Sélectionnez votre calculateur.
      </p>

      <div class="modules">

        ${calculs
          .map(
            (c, i) => `

          <button class="module" data-dim="${i}">
            <span class="icone">${c.icone}</span>
            <h3>${c.nom}</h3>
          </button>

        `
          )
          .join('')}

      </div>

      <p class="note">
        Outils pédagogiques de calcul.
        Les résultats ne constituent pas une
        validation de conformité d'une installation.
      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-dim]').forEach((bouton) => {
      bouton.onclick = () => ouvrirCalculateur(Number(bouton.dataset.dim));
    });
  }

  /* CALCULATEUR UNIVERSEL */

  function ouvrirCalculateur(index) {
    const c = calculs[index];

    afficherPage(`

      <button class="btn" id="retour">
        ← Dimensionnement
      </button>

      <h2>${c.icone} ${c.nom}</h2>

      <div class="calculateur">

        <div class="formule">
          ${c.formule}
        </div>

        <form id="formDim">

          ${
            c.reseau
              ? `

            <label for="reseau">Type de réseau</label>

            <select id="reseau">
              <option value="mono">Monophasé</option>
              <option value="tri">Triphasé équilibré</option>
            </select>

          `
              : ''
          }

          ${
            c.materiau
              ? `

            <label for="materiau">Matériau</label>

            <select id="materiau">
              <option value="cu">Cuivre</option>
              <option value="al">Aluminium</option>
              <option value="autre">Personnalisé</option>
            </select>

            <label for="rho">
              Résistivité ρ (Ω·mm²/m)
            </label>

            <input id="rho"
              type="number"
              value="0.0225"
              min="0.000001"
              step="any"
              required>

          `
              : ''
          }

          ${c.champs
            .map(
              ([nom, valeur, min, max], i) => `

            <label for="dim${i}">
              ${nom}
            </label>

            <input
              id="dim${i}"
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
          En attente du calcul
        </div>

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">
          ${c.note}
        </p>

        <p class="note">
          Calcul théorique à vocation pédagogique.
          Vérifier les conditions réelles d'utilisation.
        </p>

      </div>

    `);

    get('retour').onclick = menu;

    const form = get('formDim');

    if (c.materiau) {
      get('materiau').onchange = () => {
        const materiau = get('materiau').value;

        if (materiau === 'cu') {
          get('rho').value = 0.0225;
        }

        if (materiau === 'al') {
          get('rho').value = 0.036;
        }

        calculer();
      };

      get('rho').addEventListener('input', () => {
        get('materiau').value = 'autre';
      });
    }

    if (c.reseau) {
      get('reseau').onchange = () => {
        get('dim0').value = get('reseau').value === 'tri' ? 400 : 230;

        calculer();
      };
    }

    function calculer() {
      if (!form.checkValidity()) {
        get('resultat').textContent = 'Vérifiez les valeurs saisies.';
        return;
      }

      const valeurs = c.champs.map((champ, i) => get('dim' + i).valueAsNumber);

      const invalides = valeurs.some(
        (v, i) =>
          !Number.isFinite(v) ||
          v < c.champs[i][2] ||
          (c.champs[i][3] !== undefined && v > c.champs[i][3])
      );

      if (invalides) {
        get('resultat').textContent = 'Vérifiez les valeurs saisies.';

        return;
      }

      if (c.controle && !c.controle(valeurs)) {
        get('resultat').textContent =
          'Le cos φ souhaité doit être supérieur ou égal au cos φ initial.';

        return;
      }

      const rho = c.materiau ? get('rho').valueAsNumber : 0;

      if (c.materiau && (!Number.isFinite(rho) || rho <= 0)) {
        get('resultat').textContent = 'Résistivité incorrecte.';

        return;
      }

      const k = c.reseau && get('reseau').value === 'tri' ? Math.sqrt(3) : 2;

      const resultats = c.calcul(valeurs, rho, k);

      if (resultats.some((r) => !Number.isFinite(r[1]))) {
        get('resultat').textContent = 'Résultat hors limites.';

        return;
      }

      get('resultat').innerHTML = resultats
        .map(
          ([nom, valeur, unite]) => `

          <div style="padding:12px 0">

            <small style="
              display:block;
              color:#b6c7df;
              font-size:14px;
              font-weight:normal;
            ">
              ${nom}
            </small>

            <strong style="color:#facc15">
              ${format(valeur)} ${unite}
            </strong>

          </div>

        `
        )
        .join('');
    }

    form.onsubmit = (evenement) => {
      evenement.preventDefault();
      calculer();
    };

    get('reset').onclick = () => {
      form.reset();
      calculer();
    };

    form.addEventListener('input', calculer);

    calculer();
  }

  menu();
}
