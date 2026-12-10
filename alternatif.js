export function ouvrirAlternatif(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const format = (n) =>
    n.toLocaleString('fr-FR', {
      maximumSignificantDigits: 8,
    });

  function menu() {
    afficherPage(`
      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>⚡ Monophasé et triphasé</h2>

      <div class="modules">

        <button class="module" id="puissances">
          <span class="icone">📊</span>
          <h3>Puissances P, Q et S</h3>
        </button>

        <button class="module" id="couplages">
          <span class="icone">⚙️</span>
          <h3>Couplages étoile et triangle</h3>
        </button>

        <button class="module" id="fresnel">
          <span class="icone">📐</span>
          <h3>Diagramme de Fresnel</h3>
        </button>

      </div>
    `);

    get('retour').onclick = accueil;
    get('puissances').onclick = () => puissances(false);
    get('fresnel').onclick = () => puissances(true);
    get('couplages').onclick = couplages;
  }

  /* CALCUL DES PUISSANCES */

  function puissances(fresnel) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Monophasé et triphasé
      </button>

      <h2>
        ${fresnel ? '📐 Diagramme de Fresnel' : '📊 Puissances électriques'}
      </h2>

      <div class="calculateur">

        <label>Type de réseau</label>

        <select id="reseau">
          <option value="mono">Monophasé</option>
          <option value="tri">Triphasé équilibré</option>
        </select>

        <label>Tension efficace U (V)</label>

        <input id="u" type="number"
          value="230" min="0" step="any">

        <label>Courant efficace I (A)</label>

        <input id="i" type="number"
          value="10" min="0" step="any">

        <label>Facteur de puissance cos φ</label>

        <input id="cosphi" type="number"
          value="0.8" min="0" max="1" step="any">

        <label>Nature de la charge</label>

        <select id="charge">
          <option value="1">Inductive</option>
          <option value="-1">Capacitive</option>
        </select>

        <button class="btn calculer" id="calculer">
          Calculer
        </button>

        <div class="resultat" id="resultat"></div>

        <svg id="diagramme"
          viewBox="0 0 340 320"
          width="100%">
        </svg>

        <div class="formule" id="formules"></div>

        <p class="note">
          Calcul en régime sinusoïdal.
          En triphasé : réseau équilibré,
          tension composée et courant de ligne.
        </p>

      </div>
    `);

    function calculer() {
      const U = get('u').valueAsNumber;
      const I = get('i').valueAsNumber;
      const cos = get('cosphi').valueAsNumber;
      const signe = Number(get('charge').value);

      const tri = get('reseau').value === 'tri';

      if (
        ![U, I, cos].every(Number.isFinite) ||
        U < 0 ||
        I < 0 ||
        cos < 0 ||
        cos > 1
      ) {
        get('resultat').textContent = 'Vérifiez les valeurs saisies.';

        get('diagramme').innerHTML = '';
        get('formules').innerHTML = '';

        return;
      }

      const phi = Math.acos(cos) * signe;
      const S = (tri ? Math.sqrt(3) : 1) * U * I;
      const P = S * cos;
      const Q = S * Math.sin(phi);

      if (![S, P, Q].every(Number.isFinite)) {
        get('resultat').textContent = 'Résultat hors limites.';
        get('diagramme').innerHTML = '';
        get('formules').innerHTML = '';
        return;
      }

      get('resultat').innerHTML = `
        <div style="color:#4ade80">
          P = ${format(P)} W
        </div>

        <div style="color:#fb923c">
          Q = ${format(Q)} var
        </div>

        <div style="color:#60a5fa">
          S = ${format(S)} VA
        </div>

        <div>
          φ = ${S === 0 ? 'indéfini' : format((phi * 180) / Math.PI) + '°'}
        </div>
      `;

      get('formules').innerHTML = `
        S = ${tri ? '√3 × ' : ''}U × I<br>
        P = S × cos φ<br>
        Q = S × sin φ
      `;

      if (fresnel) {
        dessinerFresnel(phi, tri, U, I);
      } else {
        dessinerTriangle(P, Q, S);
      }
    }

    get('retour').onclick = menu;

    get('calculer').onclick = calculer;

    get('reseau').onchange = () => {
      get('u').value = get('reseau').value === 'tri' ? 400 : 230;

      calculer();
    };

    ['u', 'i', 'cosphi', 'charge'].forEach((id) => {
      get(id).addEventListener('input', calculer);
    });

    calculer();
  }

  /* TRIANGLE DES PUISSANCES */

  function dessinerTriangle(P, Q, S) {
    const svg = get('diagramme');

    if (S === 0) {
      svg.innerHTML = `
        <text x="170" y="160"
          fill="white" text-anchor="middle">
          Puissance nulle
        </text>
      `;

      return;
    }

    const x0 = 45;
    const y0 = 160;

    const x = x0 + (P / S) * 130;
    const y = y0 - (Q / S) * 130;

    svg.innerHTML = `

      <line x1="20" y1="160"
        x2="320" y2="160"
        stroke="#64748b"
        stroke-dasharray="4 4"/>

      <polygon
        points="${x0},${y0} ${x},${y0} ${x},${y}"
        fill="#60a5fa" fill-opacity="0.12"/>

      <line x1="${x0}" y1="${y0}"
        x2="${x}" y2="${y0}"
        stroke="#4ade80" stroke-width="4"/>

      <line x1="${x}" y1="${y0}"
        x2="${x}" y2="${y}"
        stroke="#fb923c" stroke-width="4"/>

      <line x1="${x0}" y1="${y0}"
        x2="${x}" y2="${y}"
        stroke="#60a5fa" stroke-width="4"/>

      <text x="${(x + x0) / 2}" y="${y0 + 22}"
        fill="#4ade80" text-anchor="middle">
        P
      </text>

      <text x="${x + 15}" y="${(y + y0) / 2}"
        fill="#fb923c">
        Q
      </text>

      <text x="${(x + x0) / 2 - 12}"
        y="${(y + y0) / 2 - 10}"
        fill="#60a5fa">
        S
      </text>

    `;
  }

  /* DIAGRAMME DE FRESNEL */

  function dessinerFresnel(phi, tri, U, I) {
    let contenu = `

      <defs>

        <marker id="flecheU"
          markerWidth="7" markerHeight="7"
          refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z"
            fill="#60a5fa"/>
        </marker>

        <marker id="flecheI"
          markerWidth="7" markerHeight="7"
          refX="6" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z"
            fill="#facc15"/>
        </marker>

      </defs>

      <circle cx="170" cy="160" r="115"
        fill="none" stroke="#304a69"/>

      <line x1="15" y1="160"
        x2="325" y2="160"
        stroke="#64748b"
        stroke-dasharray="5 5"/>

      <line x1="170" y1="15"
        x2="170" y2="305"
        stroke="#64748b"
        stroke-dasharray="5 5"/>

    `;

    const angles = tri ? [0, (-2 * Math.PI) / 3, (2 * Math.PI) / 3] : [0];

    function vecteur(a, r, couleur, fleche, nom) {
      const x = 170 + r * Math.cos(a);
      const y = 160 - r * Math.sin(a);

      const tx = 170 + (r + 16) * Math.cos(a);
      const ty = 160 - (r + 16) * Math.sin(a);

      return `

        <line x1="170" y1="160"
          x2="${x}" y2="${y}"
          stroke="${couleur}"
          stroke-width="3"
          marker-end="url(#${fleche})"/>

        <text x="${tx}" y="${ty + 4}"
          fill="${couleur}"
          font-size="13"
          text-anchor="middle">
          ${nom}
        </text>

      `;
    }

    angles.forEach((a, j) => {
      if (U > 0) {
        contenu += vecteur(
          a,
          115,
          '#60a5fa',
          'flecheU',
          tri ? 'V' + (j + 1) : 'U'
        );
      }

      if (I > 0) {
        contenu += vecteur(
          a - phi,
          75,
          '#facc15',
          'flecheI',
          tri ? 'I' + (j + 1) : 'I'
        );
      }
    });

    contenu += `
      <text x="170" y="310"
        fill="#94a3b8" font-size="11"
        text-anchor="middle">
        Vecteurs normalisés
      </text>
    `;

    get('diagramme').innerHTML = contenu;
  }

  /* COUPLAGES ETOILE ET TRIANGLE */

  function couplages() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Monophasé et triphasé
      </button>

      <h2>⚙️ Couplages étoile et triangle</h2>

      <div class="calculateur">

        <label>Type de couplage</label>

        <select id="couplage">
          <option value="Y">Étoile Y</option>
          <option value="D">Triangle Δ</option>
        </select>

        <label>Tension composée U (V)</label>

        <input id="u" type="number"
          value="400" min="0" step="any">

        <label>Module de l'impédance Z (Ω)</label>

        <input id="z" type="number"
          value="40" min="0" step="any">

        <button class="btn calculer" id="calculer">
          Calculer
        </button>

        <svg id="schema"
          viewBox="0 0 340 250"
          width="100%">
        </svg>

        <div class="resultat" id="resultat"></div>

        <div class="formule" id="formules"></div>

        <p class="note">
          Charge équilibrée composée de trois
          impédances identiques.
          Schéma pédagogique de principe.
        </p>

      </div>
    `);

    function calculer() {
      const U = get('u').valueAsNumber;
      const Z = get('z').valueAsNumber;

      const Y = get('couplage').value === 'Y';

      dessinerCouplage(Y);

      if (!Number.isFinite(U) || !Number.isFinite(Z) || U < 0 || Z <= 0) {
        get('resultat').textContent =
          'Vérifiez U et Z. Z doit être supérieure à zéro.';

        get('formules').innerHTML = '';

        return;
      }

      const V = Y ? U / Math.sqrt(3) : U;
      const J = V / Z;
      const I = Y ? J : J * Math.sqrt(3);

      if (![V, J, I].every(Number.isFinite)) {
        get('resultat').textContent = 'Résultat hors limites.';
        get('formules').innerHTML = '';
        return;
      }

      get('resultat').innerHTML = `
        Tension par branche : ${format(V)} V<br>
        Courant par branche : ${format(J)} A<br>
        Courant de ligne : ${format(I)} A
      `;

      get('formules').innerHTML = Y
        ? 'V = U / √3<br>J = V / Z<br>I = J'
        : 'V = U<br>J = V / Z<br>I = √3 × J';
    }

    get('retour').onclick = menu;
    get('calculer').onclick = calculer;

    ['couplage', 'u', 'z'].forEach((id) => {
      get(id).addEventListener('input', calculer);
    });

    calculer();
  }

  /* SCHEMAS PEDAGOGIQUES */

  function dessinerCouplage(Y) {
    const svg = get('schema');

    if (Y) {
      svg.innerHTML =
        [65, 170, 275]
          .map(
            (x, i) => `

        <text x="${x}" y="25"
          fill="#60a5fa" text-anchor="middle">
          L${i + 1}
        </text>

        <path d="M${x} 35 V65"
          stroke="white" stroke-width="2"/>

        <rect x="${x - 16}" y="65"
          width="32" height="70"
          fill="#192b44"
          stroke="#facc15" stroke-width="2"/>

        <text x="${x}" y="105"
          fill="white" text-anchor="middle">
          Z${i + 1}
        </text>

        <path d="M${x} 135 V185 H170"
          stroke="white" stroke-width="2"
          fill="none"/>

      `
          )
          .join('') +
        `

        <circle cx="170" cy="185" r="5"
          fill="#facc15"/>

        <text x="170" y="215"
          fill="#facc15" text-anchor="middle">
          Point étoile
        </text>

      `;
    } else {
      svg.innerHTML = `

        <path d="M170 35 L65 205 H275 Z"
          stroke="white" stroke-width="2"
          fill="none"/>

        <rect x="102.5" y="90"
          width="30" height="60"
          transform="rotate(31.7 117.5 120)"
          fill="#192b44"
          stroke="#facc15" stroke-width="2"/>

        <rect x="207.5" y="90"
          width="30" height="60"
          transform="rotate(-31.7 222.5 120)"
          fill="#192b44"
          stroke="#facc15" stroke-width="2"/>

        <rect x="140" y="190"
          width="60" height="30"
          fill="#192b44"
          stroke="#facc15" stroke-width="2"/>

        <g fill="white" text-anchor="middle">
          <text x="117.5" y="125">Z1</text>
          <text x="222.5" y="125">Z2</text>
          <text x="170" y="210">Z3</text>
        </g>

        <g fill="#60a5fa" text-anchor="middle">
          <circle cx="170" cy="35" r="4"/>
          <circle cx="65" cy="205" r="4"/>
          <circle cx="275" cy="205" r="4"/>
          <text x="170" y="20">L1</text>
          <text x="65" y="235">L2</text>
          <text x="275" y="235">L3</text>
        </g>

      `;
    }
  }

  menu();
}
