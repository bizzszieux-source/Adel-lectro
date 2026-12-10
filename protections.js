export function ouvrirProtections(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumSignificantDigits: 8,
    });

  const controle = (nom, condition) => `
    <div style="
      padding:15px;
      margin:10px 0;
      border:1px solid #304a69;
      border-radius:8px;
      font-size:16px;
      color:${condition ? '#4ade80' : '#fb7185'};
    ">
      ${nom}<br>
      ${condition ? '✓ Condition satisfaite' : '✗ Condition non satisfaite'}
    </div>
  `;

  /* CONFIGURATION DES OUTILS */

  const outils = [
    {
      nom: 'Protection contre les surcharges',
      icone: '🛡️',
      formule: 'Ib ≤ In ≤ Iz',
      champs: [
        ["Courant d'emploi Ib (A)", 16],
        ['Courant assigné In (A)', 20],
        ['Courant admissible Iz (A)', 25],
        ['Courant conventionnel I₂ (A)', 29],
      ],
      calcul: ([ib, inn, iz, i2]) => {
        const c1 = ib <= inn && inn <= iz;
        const c2 = i2 <= 1.45 * iz;

        return `
          ${controle('Ib ≤ In ≤ Iz', c1)}
          ${controle('I₂ ≤ 1,45 × Iz', c2)}
          <p>1,45 × Iz = ${fmt(1.45 * iz)} A</p>
        `;
      },
      note: `
        Vérification partielle de la protection
        contre les surcharges. Les caractéristiques
        doivent provenir des données techniques
        appropriées.
      `,
    },

    {
      nom: 'Court-circuit monophasé',
      icone: '⚡',
      formule: 'Ik ≈ U / Z',
      champs: [
        ['Tension efficace U (V)', 230],
        ['Impédance totale de boucle Z (Ω)', 0.1],
      ],
      calcul: ([u, z]) => {
        const ik = u / z;

        return `
          Ik ≈ ${fmt(ik)} A<br>
          ${fmt(ik / 1000)} kA
        `;
      },
      note: `
        Modèle théorique simplifié à partir
        d'une impédance connue. Ne remplace pas
        une étude de court-circuit réglementaire.
      `,
    },

    {
      nom: 'Court-circuit triphasé',
      icone: '⚙️',
      formule: 'Ik3 ≈ U / (√3 × Z)',
      champs: [
        ['Tension composée U (V)', 400],
        ['Impédance équivalente par phase (Ω)', 0.05],
      ],
      calcul: ([u, z]) => {
        const ik = u / (Math.sqrt(3) * z);

        return `
          Ik3 ≈ ${fmt(ik)} A<br>
          ${fmt(ik / 1000)} kA
        `;
      },
      note: `
        Modèle simplifié de défaut triphasé
        symétrique. Les facteurs de tension
        et autres corrections ne sont pas inclus.
      `,
    },

    {
      nom: 'Pouvoir de coupure',
      icone: '🔌',
      formule: 'PdC ≥ Ik présumé',
      champs: [
        ['Courant de court-circuit présumé (kA)', 4],
        ['Pouvoir de coupure applicable (kA)', 6],
      ],
      calcul: ([ik, pdc]) => {
        return `
          ${controle('PdC ≥ Ik', pdc >= ik)}
          <p>Écart : ${fmt(pdc - ik)} kA</p>
        `;
      },
      note: `
        Comparaison pédagogique des valeurs.
        Vérifier la tension assignée, la norme
        du produit et la nature du pouvoir
        de coupure déclaré par le constructeur.
      `,
    },

    {
      nom: 'Contrainte thermique',
      icone: '🌡️',
      formule: 'I²t ≤ k²S²',
      champs: [
        ['Énergie traversante I²t (A²·s)', 10000],
        ['Coefficient thermique k', 115],
        ['Section du conducteur S (mm²)', 2.5],
      ],
      calcul: ([energie, k, s]) => {
        const limite = (k * s) ** 2;

        return `
          <p>
            I²t = ${fmt(energie)} A²·s
          </p>
          <p>
            k²S² = ${fmt(limite)} A²·s
          </p>
          ${controle('I²t ≤ k²S²', energie <= limite)}
        `;
      },
      note: `
        Modèle adiabatique sous ses conditions
        d'application. Le coefficient k doit
        correspondre au matériau, à l'isolant
        et aux températures considérées.
      `,
    },
  ];

  /* MENU DES PROTECTIONS */

  function menu() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>🛡️ Protections électriques</h2>

      <div class="modules">

        ${outils
          .map(
            (o, i) => `
          <button class="module" data-outil="${i}">
            <span class="icone">${o.icone}</span>
            <h3>${o.nom}</h3>
          </button>
        `
          )
          .join('')}

        <button class="module" id="courbes">
          <span class="icone">📈</span>
          <h3>Courbes B, C et D</h3>
        </button>

        <button class="module" id="selectivite">
          <span class="icone">📚</span>
          <h3>Sélectivité</h3>
        </button>

        <button class="module" id="coordination">
          <span class="icone">🔧</span>
          <h3>Coordination des protections</h3>
        </button>

      </div>

      <p class="note">
        Outils pédagogiques.
        Aucune validation complète d'installation
        ne peut être déduite de ces seuls calculs.
      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-outil]').forEach((b) => {
      b.onclick = () => calculateur(Number(b.dataset.outil));
    });

    get('courbes').onclick = courbes;

    get('selectivite').onclick = () =>
      fiche(
        'Sélectivité des protections',
        `
        <h3>Définition</h3>
        <p>
          La sélectivité vise à limiter la coupure
          à la partie de l'installation affectée
          par un défaut.
        </p>

        <h3>Types de sélectivité</h3>
        <ul>
          <li>Ampèremétrique</li>
          <li>Chronométrique</li>
          <li>Énergétique</li>
          <li>Logique</li>
        </ul>

        <h3>Sélectivité totale ou partielle</h3>
        <p>
          Elle dépend des caractéristiques
          des appareils et des conditions
          de défaut.
        </p>

        <p>
          Consulter les tableaux de sélectivité
          du constructeur.
        </p>
      `
      );

    get('coordination').onclick = () =>
      fiche(
        'Coordination des protections',
        `
        <h3>Objectifs</h3>

        <ul>
          <li>Protection contre les surcharges.</li>
          <li>Protection contre les courts-circuits.</li>
          <li>Protection thermique des conducteurs.</li>
          <li>Continuité de service.</li>
        </ul>

        <h3>Coordination et filiation</h3>

        <p>
          Les associations d'appareils doivent
          être étudiées à partir des données
          validées par les fabricants.
        </p>

        <h3>Vérifications complémentaires</h3>

        <p>
          Conditions de pose, courant admissible,
          régime de neutre, temps de coupure,
          caractéristiques des appareils et
          exigences normatives applicables.
        </p>
      `
      );
  }

  /* CALCULATEUR UNIVERSEL */

  function calculateur(index) {
    const o = outils[index];

    afficherPage(`

      <button class="btn" id="retour">
        ← Protections
      </button>

      <h2>${o.icone} ${o.nom}</h2>

      <div class="calculateur">

        <div class="formule">
          ${o.formule}
        </div>

        <form id="formProtection">

          ${o.champs
            .map(
              ([nom, valeur], i) => `

            <label for="pro${i}">
              ${nom}
            </label>

            <input id="pro${i}"
              type="number"
              min="0.000001"
              step="any"
              value="${valeur}"
              required>

          `
            )
            .join('')}

          <button class="btn calculer" type="submit">
            Vérifier / Calculer
          </button>

        </form>

        <div class="resultat" id="resultat"
          aria-live="polite">
        </div>

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">
          ${o.note}
        </p>

      </div>

    `);

    const form = get('formProtection');

    function calculer() {
      const valeurs = o.champs.map((c, i) => get('pro' + i).valueAsNumber);

      if (
        !form.checkValidity() ||
        valeurs.some((v) => !Number.isFinite(v) || v <= 0)
      ) {
        get('resultat').textContent = 'Vérifiez les valeurs saisies.';

        return;
      }

      get('resultat').innerHTML = o.calcul(valeurs);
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

  /* COURBES DE DECLENCHEMENT */

  function courbes() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Protections
      </button>

      <h2>📈 Courbes B, C et D</h2>

      <div class="calculateur">

        <label for="courbe">
          Type de courbe
        </label>

        <select id="courbe">
          <option value="B">Courbe B</option>
          <option value="C">Courbe C</option>
          <option value="D">Courbe D</option>
        </select>

        <label for="calibre">
          Courant assigné In (A)
        </label>

        <input id="calibre"
          type="number"
          value="16"
          min="0.000001"
          step="any">

        <div class="resultat" id="resultat"></div>

        <svg id="graphique"
          viewBox="0 0 340 220"
          width="100%">
        </svg>

        <p class="note">
          Représentation indicative des plages
          de déclenchement magnétique des
          disjoncteurs de type B, C et D.
          Ce graphique n'est pas une courbe
          temps-courant constructeur.
        </p>

      </div>

    `);

    function actualiser() {
      const inn = get('calibre').valueAsNumber;

      const plages = {
        B: [3, 5],
        C: [5, 10],
        D: [10, 20],
      };

      const type = get('courbe').value;

      const [mini, maxi] = plages[type];

      if (!Number.isFinite(inn) || inn <= 0) {
        get('resultat').textContent = 'Courant assigné incorrect.';

        get('graphique').innerHTML = '';

        return;
      }

      get('resultat').innerHTML = `
        Courbe ${type}<br>
        ${mini} à ${maxi} × In<br>
        ${fmt(mini * inn)} à
        ${fmt(maxi * inn)} A
      `;

      const couleurs = {
        B: '#4ade80',
        C: '#60a5fa',
        D: '#fb923c',
      };

      let svg = '';

      ['B', 'C', 'D'].forEach((nom, j) => {
        const [a, b] = plages[nom];

        const y = 30 + j * 50;

        svg += `

          <text x="15" y="${y + 20}"
            fill="white" font-size="15">
            ${nom}
          </text>

          <rect x="${45 + a * 13}"
            y="${y}"
            width="${(b - a) * 13}"
            height="30"
            rx="4"
            fill="${couleurs[nom]}"
            opacity="${type === nom ? 1 : 0.35}"/>

        `;
      });

      [0, 5, 10, 15, 20].forEach((n) => {
        svg += `
          <text x="${45 + n * 13}" y="195"
            fill="#94a3b8"
            font-size="11"
            text-anchor="middle">
            ${n}
          </text>
        `;
      });

      svg += `
        <text x="170" y="215"
          fill="white"
          text-anchor="middle"
          font-size="12">
          Multiple du courant In
        </text>
      `;

      get('graphique').innerHTML = svg;
    }

    get('retour').onclick = menu;

    get('courbe').onchange = actualiser;

    get('calibre').oninput = actualiser;

    actualiser();
  }

  /* FICHES PEDAGOGIQUES */

  function fiche(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Protections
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
