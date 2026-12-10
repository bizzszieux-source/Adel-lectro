export function ouvrirSimulateurs(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    Number.isFinite(n)
      ? n.toLocaleString('fr-FR', {
          maximumSignificantDigits: 7,
        })
      : 'Indéfini';

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const modules = [
      ['🔌', 'Circuit série', 'serie'],
      ['⚡', 'Circuit parallèle', 'parallele'],
      ['📐', 'Circuit mixte', 'mixte'],
      ['🔀', 'Lois de Kirchhoff', 'kirchhoff'],
      ['📈', 'Oscilloscope virtuel', 'scope'],
      ['🌀', 'Circuit RL', 'rl'],
      ['🔋', 'Circuit RC', 'rc'],
      ['📊', 'Circuit RLC', 'rlc'],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>📊 Simulateurs électriques</h2>

      <p class="description">
        Laboratoire virtuel d'électrotechnique.
        Modifiez les paramètres et observez
        les résultats en temps réel.
      </p>

      <div class="modules">

        ${modules
          .map(
            ([icone, nom, id]) => `

          <button class="module" data-sim="${id}">
            <span class="icone">${icone}</span>
            <h3>${nom}</h3>
          </button>

        `
          )
          .join('')}

      </div>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-sim]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.sim;

        if (id === 'scope') {
          oscilloscope();
        } else if (['rl', 'rc', 'rlc'].includes(id)) {
          circuitAlternatif(id);
        } else {
          circuitResistif(id);
        }
      };
    });
  }

  /* =================================
     OUTILS COMMUNS
     ================================= */

  function champ(id, nom, valeur, min, max, pas) {
    return `

      <label for="${id}">
        ${nom} :
        <strong id="${id}Valeur">${valeur}</strong>
      </label>

      <input id="${id}"
        type="range"
        min="${min}"
        max="${max}"
        step="${pas}"
        value="${valeur}"
        style="accent-color:#facc15;padding:8px">

    `;
  }

  function valeur(id) {
    const v = Number(get(id).value);

    if (get(id + 'Valeur')) {
      get(id + 'Valeur').textContent = fmt(v);
    }

    return v;
  }

  function resultats(tableau) {
    get('resultat').innerHTML = tableau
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

          <strong>
            ${fmt(v)} ${unite}
          </strong>

        </div>

      `
      )
      .join('');
  }

  /* =================================
     CIRCUITS RESISTIFS
     ================================= */

  function circuitResistif(type) {
    const titres = {
      serie: 'Circuit série',
      parallele: 'Circuit parallèle',
      mixte: 'Circuit mixte',
      kirchhoff: 'Lois de Kirchhoff',
    };

    const mixte = type === 'mixte' || type === 'kirchhoff';

    afficherPage(`

      <button class="btn" id="retour">
        ← Simulateurs
      </button>

      <h2>⚡ ${titres[type]}</h2>

      <div class="calculateur">

        <svg id="schema"
          viewBox="0 0 360 260"
          width="100%">
        </svg>

        ${champ('u', 'Tension U (V)', 24, 0, 48, 1)}

        ${champ('r1', 'Résistance R1 (Ω)', 100, 10, 1000, 10)}

        ${champ('r2', 'Résistance R2 (Ω)', 200, 10, 1000, 10)}

        ${mixte ? champ('r3', 'Résistance R3 (Ω)', 300, 10, 1000, 10) : ''}

        <div class="formule" id="formules"></div>

        <div class="resultat" id="resultat"></div>

        <div id="verification"></div>

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">
          Simulation idéale en courant continu.
          Les résistances sont supposées constantes.
        </p>

      </div>

    `);

    function calculer() {
      const U = valeur('u');
      const R1 = valeur('r1');
      const R2 = valeur('r2');

      const R3 = mixte ? valeur('r3') : 0;

      let Req, I, I1, I2, I3, U1, U2, U3;

      if (type === 'serie') {
        Req = R1 + R2;

        I = U / Req;

        I1 = I;
        I2 = I;

        U1 = R1 * I;
        U2 = R2 * I;

        get('formules').textContent = 'Req = R1 + R2';
      } else if (type === 'parallele') {
        Req = (R1 * R2) / (R1 + R2);

        I = U / Req;

        I1 = U / R1;
        I2 = U / R2;

        U1 = U;
        U2 = U;

        get('formules').textContent = 'Req = R1 × R2 / (R1 + R2)';
      } else {
        const Rp = (R2 * R3) / (R2 + R3);

        Req = R1 + Rp;

        I = U / Req;

        I1 = I;

        U1 = R1 * I;
        U2 = Rp * I;
        U3 = U2;

        I2 = U2 / R2;
        I3 = U3 / R3;

        get('formules').textContent = 'Req = R1 + (R2 × R3)/(R2 + R3)';
      }

      const tableau = [
        ['Résistance équivalente', Req, 'Ω'],

        ['Courant total', I * 1000, 'mA'],

        ['Courant I1', I1 * 1000, 'mA'],

        ['Courant I2', I2 * 1000, 'mA'],

        ['Tension U1', U1, 'V'],

        ['Tension U2', U2, 'V'],

        ['Puissance totale', U * I, 'W'],
      ];

      if (mixte) {
        tableau.push(['Courant I3', I3 * 1000, 'mA'], ['Tension U3', U3, 'V']);
      }

      resultats(tableau);

      dessinerCircuit(type, U, R1, R2, R3);

      if (type === 'kirchhoff') {
        get('verification').innerHTML = `

          <h3>Vérification des lois de Kirchhoff</h3>

          <p style="color:#4ade80">
            Loi des nœuds :
            I = I2 + I3
          </p>

          <p>
            ${fmt(I * 1000)} =
            ${fmt((I2 + I3) * 1000)} mA
          </p>

          <p style="color:#60a5fa">
            Loi des mailles :
            U = U1 + U2
          </p>

          <p>
            ${fmt(U)} =
            ${fmt(U1 + U2)} V
          </p>

        `;
      }
    }

    get('retour').onclick = menu;

    const ids = mixte ? ['u', 'r1', 'r2', 'r3'] : ['u', 'r1', 'r2'];

    ids.forEach((id) => {
      get(id).oninput = calculer;
    });

    get('reset').onclick = () => {
      get('u').value = 24;
      get('r1').value = 100;
      get('r2').value = 200;

      if (mixte) {
        get('r3').value = 300;
      }

      calculer();
    };

    calculer();
  }

  /* =================================
     DESSIN DES CIRCUITS
     ================================= */

  function dessinerCircuit(type, U, R1, R2, R3) {
    const fil = (x1, y1, x2, y2) => `
      <line x1="${x1}" y1="${y1}"
        x2="${x2}" y2="${y2}"
        stroke="#cbd5e1" stroke-width="2"/>
    `;

    const texte = (x, y, t, c = '#ffffff') => `
      <text x="${x}" y="${y}"
        fill="${c}" font-size="12"
        text-anchor="middle">
        ${t}
      </text>
    `;

    function resistance(x, y, nom, r, vertical) {
      return `

        <rect
          x="${x - (vertical ? 15 : 35)}"
          y="${y - (vertical ? 35 : 15)}"
          width="${vertical ? 30 : 70}"
          height="${vertical ? 70 : 30}"
          fill="#192b44"
          stroke="#60a5fa"
          stroke-width="2"/>

        ${texte(x, y + 4, nom)}

        ${texte(
          vertical ? x + 43 : x,
          vertical ? y + 4 : y - 22,
          r + ' Ω',
          '#60a5fa'
        )}

      `;
    }

    let dessin = `

      ${fil(35, 45, 35, 105)}
      ${fil(35, 155, 35, 220)}

      <circle cx="35" cy="130" r="25"
        fill="#192b44"
        stroke="#facc15"
        stroke-width="2"/>

      ${texte(35, 134, 'U', '#facc15')}
      ${texte(35, 95, '+')}
      ${texte(35, 174, '−')}
      ${texte(180, 245, U + ' V', '#facc15')}

    `;

    if (type === 'serie') {
      dessin += `

        ${fil(35, 45, 95, 45)}
        ${fil(165, 45, 205, 45)}
        ${fil(275, 45, 310, 45)}
        ${fil(310, 45, 310, 220)}
        ${fil(310, 220, 35, 220)}

        ${resistance(130, 45, 'R1', R1, false)}
        ${resistance(240, 45, 'R2', R2, false)}

      `;
    } else if (type === 'parallele') {
      dessin += `

        ${fil(35, 45, 275, 45)}
        ${fil(35, 220, 275, 220)}

        ${fil(145, 45, 145, 95)}
        ${fil(145, 165, 145, 220)}

        ${fil(275, 45, 275, 95)}
        ${fil(275, 165, 275, 220)}

        ${resistance(145, 130, 'R1', R1, true)}
        ${resistance(275, 130, 'R2', R2, true)}

      `;
    } else {
      dessin += `

        ${fil(35, 45, 85, 45)}

        ${resistance(120, 45, 'R1', R1, false)}

        ${fil(155, 45, 275, 45)}
        ${fil(35, 220, 275, 220)}

        ${fil(190, 45, 190, 95)}
        ${fil(190, 165, 190, 220)}

        ${fil(275, 45, 275, 95)}
        ${fil(275, 165, 275, 220)}

        ${resistance(190, 130, 'R2', R2, true)}
        ${resistance(275, 130, 'R3', R3, true)}

      `;
    }

    get('schema').innerHTML = dessin;
  }

  /* =================================
     OSCILLOSCOPE VIRTUEL
     ================================= */

  function oscilloscope() {
    afficherPage(`

      <button class="btn" id="retour">
        ← Simulateurs
      </button>

      <h2>📈 Oscilloscope virtuel</h2>

      <div class="calculateur">

        <svg id="ecranScope"
          viewBox="0 0 400 270"
          width="100%"
          style="
            background:#06100c;
            border:1px solid #304a69;
            border-radius:12px;
          ">
        </svg>

        <p style="color:#facc15">
          ● CH1 : Tension — 100 V/div
        </p>

        <p style="color:#38bdf8">
          ● CH2 : Courant — 5 A/div
        </p>

        <label for="temps">
          Base de temps
        </label>

        <select id="temps">
          <option value="1">1 ms/div</option>
          <option value="2">2 ms/div</option>
          <option value="5" selected>5 ms/div</option>
          <option value="10">10 ms/div</option>
        </select>

        ${champ('f', 'Fréquence (Hz)', 50, 10, 100, 1)}

        ${champ('u', 'Tension efficace (V)', 230, 0, 280, 1)}

        ${champ('i', 'Courant efficace (A)', 10, 0, 14, 0.5)}

        ${champ('phi', 'Déphasage (°)', 30, -90, 90, 1)}

        <div class="resultat" id="resultat"></div>

        <button class="btn" id="reset">
          Réinitialiser
        </button>

        <p class="note">
          Signaux sinusoïdaux idéaux.
          Les voies tension et courant utilisent
          des échelles verticales indépendantes.
        </p>

      </div>

    `);

    function calculer() {
      const f = valeur('f');
      const U = valeur('u');
      const I = valeur('i');
      const phi = valeur('phi');

      const angle = (phi * Math.PI) / 180;

      const ms = Number(get('temps').value);

      const duree = (ms * 10) / 1000;

      let svg = '';

      /* GRILLE HORIZONTALE */

      for (let j = 0; j <= 10; j++) {
        const x = 35 + j * 35;

        svg += `

          <line x1="${x}" y1="20"
            x2="${x}" y2="240"
            stroke="#214b3a"/>

          <text x="${x}" y="255"
            fill="#94a3b8"
            font-size="9"
            text-anchor="middle">
            ${j * ms}
          </text>

        `;
      }

      /* GRILLE VERTICALE */

      for (let j = 0; j <= 8; j++) {
        const y = 20 + j * 27.5;

        svg += `

          <line x1="35" y1="${y}"
            x2="385" y2="${y}"
            stroke="#214b3a"/>

        `;
      }

      svg += `

        <line x1="35" y1="130"
          x2="385" y2="130"
          stroke="#648c77"
          stroke-dasharray="4 4"/>

        <text x="385" y="268"
          fill="#94a3b8"
          text-anchor="end"
          font-size="10">
          t (ms)
        </text>

      `;

      /* CONSTRUCTION DES SIGNAUX */

      function signal(amplitude, phase, echelle) {
        let chemin = '';

        for (let j = 0; j <= 600; j++) {
          const t = (j / 600) * duree;

          const x = 35 + (j / 600) * 350;

          const y =
            130 -
            (amplitude / echelle) *
              27.5 *
              Math.sin(2 * Math.PI * f * t - phase);

          chemin += (j === 0 ? 'M' : 'L') + x + ',' + y + ' ';
        }

        return chemin;
      }

      const Umax = U * Math.sqrt(2);
      const Imax = I * Math.sqrt(2);

      svg += `

        <path d="${signal(Umax, 0, 100)}"
          stroke="#facc15"
          stroke-width="2"
          fill="none"/>

        <path d="${signal(Imax, angle, 5)}"
          stroke="#38bdf8"
          stroke-width="2"
          fill="none"/>

      `;

      get('ecranScope').innerHTML = svg;

      resultats([
        ['Période T', 1000 / f, 'ms'],

        ['Tension maximale', Umax, 'V'],

        ['Courant maximal', Imax, 'A'],

        ['Facteur de puissance', Math.cos(angle), ''],

        ['Puissance active', U * I * Math.cos(angle), 'W'],

        ['Puissance réactive', U * I * Math.sin(angle), 'var'],

        ['Puissance apparente', U * I, 'VA'],
      ]);
    }

    get('retour').onclick = menu;

    ['f', 'u', 'i', 'phi', 'temps'].forEach((id) => {
      get(id).oninput = calculer;
    });

    get('reset').onclick = () => {
      get('f').value = 50;
      get('u').value = 230;
      get('i').value = 10;
      get('phi').value = 30;
      get('temps').value = 5;

      calculer();
    };

    calculer();
  }

  /* =================================
     CIRCUITS RL RC RLC
     ================================= */

  function circuitAlternatif(type) {
    const inductance = type !== 'rc';

    const condensateur = type !== 'rl';

    afficherPage(`

      <button class="btn" id="retour">
        ← Simulateurs
      </button>

      <h2>Circuit ${type.toUpperCase()} série</h2>

      <div class="calculateur">

        <div class="formule">
          Z = √(R² + (XL − XC)²)
        </div>

        ${champ('u', 'Tension efficace (V)', 24, 0, 48, 1)}

        ${champ('f', 'Fréquence (Hz)', 50, 1, 1000, 1)}

        ${champ('r', 'Résistance (Ω)', 100, 10, 1000, 10)}

        ${inductance ? champ('l', 'Inductance (mH)', 100, 1, 1000, 1) : ''}

        ${condensateur ? champ('c', 'Capacité (µF)', 100, 1, 1000, 1) : ''}

        <h3>Triangle des impédances</h3>

        <svg id="diagramme"
          viewBox="0 0 340 300"
          width="100%">
        </svg>

        <div class="resultat" id="resultat"></div>

        <p class="note">
          Modèle série idéal en régime sinusoïdal.
          Les pertes propres de la bobine et du
          condensateur sont négligées.
        </p>

      </div>

    `);

    function calculer() {
      const U = valeur('u');
      const f = valeur('f');
      const R = valeur('r');

      const L = inductance ? valeur('l') / 1000 : 0;

      const C = condensateur ? valeur('c') / 1000000 : 0;

      const omega = 2 * Math.PI * f;

      const XL = inductance ? omega * L : 0;

      const XC = condensateur ? 1 / (omega * C) : 0;

      const X = XL - XC;

      const Z = Math.hypot(R, X);

      const I = U / Z;

      const phi = Math.atan2(X, R);

      const tableau = [
        ['Réactance inductive XL', XL, 'Ω'],

        ['Réactance capacitive XC', XC, 'Ω'],

        ['Réactance totale X', X, 'Ω'],

        ['Impédance Z', Z, 'Ω'],

        ['Courant efficace', I, 'A'],

        ['Déphasage', (phi * 180) / Math.PI, '°'],

        ['Facteur de puissance', R / Z, ''],

        ['Puissance active', R * I ** 2, 'W'],

        ['Puissance réactive', X * I ** 2, 'var'],
      ];

      if (type === 'rlc') {
        const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));

        tableau.push(['Fréquence de résonance', f0, 'Hz']);
      }

      resultats(tableau);

      const x0 = 45;
      const y0 = 150;

      const x = x0 + (R / Z) * 120;
      const y = y0 - (X / Z) * 120;

      get('diagramme').innerHTML = `

        <line x1="20" y1="150"
          x2="320" y2="150"
          stroke="#64748b"
          stroke-dasharray="4 4"/>

        <polygon
          points="${x0},${y0}
                  ${x},${y0}
                  ${x},${y}"
          fill="#60a5fa"
          fill-opacity="0.1"/>

        <line x1="${x0}" y1="${y0}"
          x2="${x}" y2="${y0}"
          stroke="#4ade80"
          stroke-width="4"/>

        <line x1="${x}" y1="${y0}"
          x2="${x}" y2="${y}"
          stroke="#fb923c"
          stroke-width="4"/>

        <line x1="${x0}" y1="${y0}"
          x2="${x}" y2="${y}"
          stroke="#60a5fa"
          stroke-width="4"/>

        <text x="${(x + x0) / 2}" y="${y0 + 22}"
          fill="#4ade80" text-anchor="middle">
          R
        </text>

        <text x="${x + 12}" y="${(y + y0) / 2}"
          fill="#fb923c">
          X
        </text>

        <text x="${(x + x0) / 2 - 12}"
          y="${(y + y0) / 2 - 12}"
          fill="#60a5fa">
          Z
        </text>

        <text x="170" y="292"
          text-anchor="middle"
          fill="#facc15" font-size="13">
          φ = ${fmt((phi * 180) / Math.PI)}°
        </text>

      `;
    }

    get('retour').onclick = menu;

    const ids = ['u', 'f', 'r'];

    if (inductance) ids.push('l');

    if (condensateur) ids.push('c');

    ids.forEach((id) => {
      get(id).oninput = calculer;
    });

    calculer();
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
