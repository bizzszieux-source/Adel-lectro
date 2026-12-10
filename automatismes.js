export function ouvrirAutomatismes(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const bit = (v) => (v ? 1 : 0);

  const couleur = (v) => (v ? '#4ade80' : '#94a3b8');

  /* =================================
     OUTILS COMMUNS
     ================================= */

  function page(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Automatismes industriels
      </button>

      <h2>${titre}</h2>

      <div class="calculateur">

        ${contenu}

        <p class="note">
          Simulation pédagogique virtuelle.
          Aucun pilotage d'équipement physique.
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

  function voyant(nom, actif) {
    return `

      <div style="
        display:flex;
        align-items:center;
        justify-content:space-between;
        padding:12px;
        margin:8px 0;
        background:#0b1220;
        border:1px solid #304a69;
        border-radius:8px;
      ">

        <span>${nom}</span>

        <strong style="color:${couleur(actif)}">
          ● ${bit(actif)}
        </strong>

      </div>

    `;
  }

  function bloc(x, y, w, h, nom, actif) {
    return `

      <rect x="${x}" y="${y}"
        width="${w}" height="${h}" rx="6"
        fill="${actif ? '#166534' : '#192b44'}"
        stroke="${couleur(actif)}"
        stroke-width="2"/>

      <text x="${x + w / 2}" y="${y + h / 2 + 5}"
        text-anchor="middle"
        fill="white" font-size="12">
        ${nom}
      </text>

    `;
  }

  function ligne(x1, y1, x2, y2, actif = false) {
    return `
      <line x1="${x1}" y1="${y1}"
        x2="${x2}" y2="${y2}"
        stroke="${couleur(actif)}"
        stroke-width="3"/>
    `;
  }

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const modules = [
      ['🔀', 'Portes logiques', logique],

      ['📋', 'Tables de vérité', tables],

      ['📐', 'Algèbre de Boole', boole],

      ['🪜', 'Langage LADDER', ladder],

      ['📊', 'GRAFCET', cuve],

      ['⏱️', 'Temporisateur TON', () => temporisateur('TON')],

      ['⏱️', 'Temporisateur TOF', () => temporisateur('TOF')],

      ['⏱️', 'Temporisateur TP', () => temporisateur('TP')],

      ['🔢', 'Compteur CTU', () => compteur('CTU')],

      ['🔢', 'Compteur CTD', () => compteur('CTD')],

      ['💾', 'Bascule RS', bascule],

      ['🖥️', 'Automate programmable', automate],

      ['📦', 'Convoyeur industriel', convoyeur],

      ['💧', 'Remplissage de cuve', cuve],

      ['🚦', 'Feux tricolores', feux],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>⚙️ Automatismes industriels</h2>

      <p class="description">
        Laboratoire virtuel de logique
        et de programmation industrielle.
      </p>

      <div class="modules">

        ${modules
          .map(
            ([icone, nom], i) => `

          <button class="module" data-auto="${i}">

            <span class="icone">${icone}</span>

            <h3>${nom}</h3>

          </button>

        `
          )
          .join('')}

      </div>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-auto]').forEach((b) => {
      b.onclick = () => modules[Number(b.dataset.auto)][2]();
    });
  }

  /* =================================
     PORTES LOGIQUES
     ================================= */

  const portes = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'];

  function calculLogique(type, a, b) {
    switch (type) {
      case 'AND':
        return a && b;

      case 'OR':
        return a || b;

      case 'NOT':
        return !a;

      case 'NAND':
        return !(a && b);

      case 'NOR':
        return !(a || b);

      case 'XOR':
        return a !== b;

      case 'XNOR':
        return a === b;
    }
  }

  function selectPorte() {
    return `

      <label for="porte">
        Fonction logique
      </label>

      <select id="porte">

        ${portes
          .map(
            (p) => `
          <option value="${p}">${p}</option>
        `
          )
          .join('')}

      </select>

    `;
  }

  function tableVerite(type) {
    const combinaisons =
      type === 'NOT'
        ? [
            [false, false],
            [true, false],
          ]
        : [
            [false, false],
            [false, true],
            [true, false],
            [true, true],
          ];

    return `

      <table style="
        width:100%;
        border-collapse:collapse;
        text-align:center;
        margin:20px 0;
      ">

        <thead>

          <tr>

            <th style="padding:10px">A</th>

            ${type !== 'NOT' ? '<th>B</th>' : ''}

            <th>S</th>

          </tr>

        </thead>

        <tbody>

          ${combinaisons
            .map(([a, b]) => {
              const s = calculLogique(type, a, b);

              return `

              <tr style="
                border-bottom:1px solid #304a69;
              ">

                <td style="padding:12px">${bit(a)}</td>

                ${type !== 'NOT' ? '<td>' + bit(b) + '</td>' : ''}

                <td style="
                  color:${couleur(s)};
                  font-weight:bold;
                ">${bit(s)}</td>

              </tr>

            `;
            })
            .join('')}

        </tbody>

      </table>

    `;
  }

  function logique() {
    let a = false;
    let b = false;

    page(
      'Portes logiques',
      `

      ${selectPorte()}

      <svg id="schema"
        viewBox="0 0 360 200"
        width="100%">
      </svg>

      ${bouton('a', 'Inverser A')}

      ${bouton('b', 'Inverser B')}

      <div id="resultat"></div>

      <h3>Table de vérité</h3>

      <div id="table"></div>

    `
    );

    function actualiser() {
      const p = get('porte').value;

      const s = calculLogique(p, a, b);

      const inverse = ['NOT', 'NAND', 'NOR', 'XNOR'].includes(p);

      const symbole = {
        AND: '&amp;',
        NAND: '&amp;',
        OR: '≥1',
        NOR: '≥1',
        NOT: '1',
        XOR: '=1',
        XNOR: '=1',
      }[p];

      get('schema').innerHTML = `

        ${bloc(10, 25, 60, 40, 'A=' + bit(a), a)}

        ${ligne(70, 45, 115, 45, a)}

        ${ligne(115, 45, 115, p === 'NOT' ? 95 : 75, a)}

        ${ligne(115, p === 'NOT' ? 95 : 75, 135, p === 'NOT' ? 95 : 75, a)}

        ${
          p !== 'NOT'
            ? `

          ${bloc(10, 125, 60, 40, 'B=' + bit(b), b)}

          ${ligne(70, 145, 115, 145, b)}

          ${ligne(115, 145, 115, 115, b)}

          ${ligne(115, 115, 135, 115, b)}

        `
            : ''
        }

        <rect x="135" y="45"
          width="90" height="100"
          fill="#192b44"
          stroke="white" stroke-width="2"/>

        <text x="180" y="104"
          fill="white"
          text-anchor="middle"
          font-size="24">

          ${symbole}

        </text>

        ${
          inverse
            ? `

          <circle cx="231" cy="95" r="6"
            stroke="white"
            stroke-width="2"
            fill="#0b1220"/>

        `
            : ''
        }

        ${ligne(inverse ? 237 : 225, 95, 275, 95, s)}

        ${bloc(275, 75, 65, 40, 'S=' + bit(s), s)}

      `;

      get('b').disabled = p === 'NOT';

      get('resultat').innerHTML =
        voyant('Entrée A', a) +
        (p === 'NOT' ? '' : voyant('Entrée B', b)) +
        voyant('Sortie S', s);

      get('table').innerHTML = tableVerite(p);
    }

    get('a').onclick = () => {
      a = !a;

      actualiser();
    };

    get('b').onclick = () => {
      b = !b;

      actualiser();
    };

    get('porte').onchange = actualiser;

    actualiser();
  }

  function tables() {
    page(
      'Tables de vérité',
      `

      ${selectPorte()}

      <div id="table"></div>

    `
    );

    function actualiser() {
      get('table').innerHTML = tableVerite(get('porte').value);
    }

    get('porte').onchange = actualiser;

    actualiser();
  }

  /* =================================
     ALGEBRE DE BOOLE
     ================================= */

  function boole() {
    page(
      'Algèbre de Boole',
      `

      <h3>Fonctions fondamentales</h3>

      <p>ET : S = A · B</p>

      <p>OU : S = A + B</p>

      <p>NON : S = ¬A</p>

      <h3>Identités remarquables</h3>

      <p>A + 0 = A</p>

      <p>A · 1 = A</p>

      <p>A + 1 = 1</p>

      <p>A · 0 = 0</p>

      <p>A + A = A</p>

      <p>A · A = A</p>

      <p>A + ¬A = 1</p>

      <p>A · ¬A = 0</p>

      <h3>Lois de De Morgan</h3>

      <p>¬(A · B) = ¬A + ¬B</p>

      <p>¬(A + B) = ¬A · ¬B</p>

      <h3>Distributivité</h3>

      <p>A · (B + C) = A · B + A · C</p>

      <p>A + (B · C) = (A + B) · (A + C)</p>

    `
    );
  }

  /* =================================
     LANGAGE LADDER
     ================================= */

  function ladder() {
    let a = false;
    let b = false;

    page(
      'Langage LADDER',
      `

      <label for="mode">
        Association des contacts
      </label>

      <select id="mode">

        <option value="serie">
          Série : ET
        </option>

        <option value="parallele">
          Parallèle : OU
        </option>

      </select>

      <svg id="schema"
        viewBox="0 0 360 230"
        width="100%">
      </svg>

      ${bouton('a', 'Inverser contact A')}

      ${bouton('b', 'Inverser contact B')}

      <div id="resultat"></div>

    `
    );

    function contact(x, y, nom, actif) {
      return `

        ${ligne(x - 30, y, x - 9, y, actif)}

        ${ligne(x - 9, y - 17, x - 9, y + 17, actif)}

        ${ligne(x + 9, y - 17, x + 9, y + 17, actif)}

        ${ligne(x + 9, y, x + 30, y, actif)}

        <text x="${x}" y="${y - 25}"
          fill="white"
          text-anchor="middle"
          font-size="12">

          ${nom}

        </text>

      `;
    }

    function actualiser() {
      const serie = get('mode').value === 'serie';

      const q = serie ? a && b : a || b;

      let svg = `

        ${ligne(20, 15, 20, 210, true)}

        ${ligne(340, 15, 340, 210)}

      `;

      if (serie) {
        svg += `

          ${ligne(20, 95, 60, 95, true)}

          ${contact(90, 95, 'A', a)}

          ${ligne(120, 95, 150, 95, a)}

          ${contact(180, 95, 'B', b)}

          ${ligne(210, 95, 260, 95, q)}

        `;
      } else {
        svg += `

          ${ligne(20, 60, 110, 60, true)}

          ${contact(140, 60, 'A', a)}

          ${ligne(170, 60, 220, 60, a)}

          ${ligne(20, 150, 110, 150, true)}

          ${contact(140, 150, 'B', b)}

          ${ligne(170, 150, 220, 150, b)}

          ${ligne(220, 60, 220, 95, a)}

          ${ligne(220, 150, 220, 95, b)}

          ${ligne(220, 95, 260, 95, q)}

        `;
      }

      svg += `

        <path d="M275 75 Q250 95 275 115
                 M290 75 Q315 95 290 115"
          fill="none"
          stroke="${couleur(q)}"
          stroke-width="3"/>

        ${ligne(305, 95, 340, 95, q)}

        <text x="282" y="55"
          text-anchor="middle"
          font-size="13"
          fill="white">Q</text>

      `;

      get('schema').innerHTML = svg;

      get('resultat').innerHTML =
        voyant('Contact A', a) + voyant('Contact B', b) + voyant('Bobine Q', q);
    }

    get('a').onclick = () => {
      a = !a;
      actualiser();
    };

    get('b').onclick = () => {
      b = !b;
      actualiser();
    };

    get('mode').onchange = actualiser;

    actualiser();
  }

  /* =================================
     TEMPORISATEURS TON TOF TP
     ================================= */

  function temporisateur(type) {
    let entree = false;

    let sortie = false;

    let et = 0;

    let actif = false;

    let temps = 0;

    const historique = [];

    const descriptions = {
      TON: "Retard à l'enclenchement",

      TOF: 'Retard au déclenchement',

      TP: 'Impulsion temporisée',
    };

    page(
      'Temporisateur ' + type,
      `

      <h3>${descriptions[type]}</h3>

      <label for="pt">
        Durée programmée PT (s)
      </label>

      <input id="pt" type="number"
        min="1" max="60" step="1" value="5">

      ${bouton('in', 'Inverser entrée IN')}

      ${bouton('tick', 'Avancer de 1 seconde')}

      ${bouton('reset', 'Réinitialiser')}

      <div id="resultat"></div>

      <h3>Chronogramme logique</h3>

      <svg id="schema"
        viewBox="0 0 360 200"
        width="100%">
      </svg>

      <p>
        Le temps est simulé manuellement
        par pas d'une seconde.
      </p>

    `
    );

    function memoriser() {
      historique.push([temps, entree, sortie]);

      if (historique.length > 16) {
        historique.shift();
      }
    }

    function actualiser() {
      const pt = Number(get('pt').value);

      get('resultat').innerHTML =
        voyant('Entrée IN', entree) +
        voyant('Sortie Q', sortie) +
        `

        <div class="resultat">

          Temps écoulé ET : ${et} s

          <br>

          Temps programmé PT : ${pt} s

          <br>

          Temps simulé : ${temps} s

        </div>

        <div style="
          background:#304a69;
          height:18px;
          border-radius:8px;
          overflow:hidden;
        ">

          <div style="
            height:100%;
            width:${Math.min(100, (et / pt) * 100)}%;
            background:#4ade80;
          "></div>

        </div>

      `;

      let svg = '';

      const pas = 290 / Math.max(1, historique.length - 1);

      [0, 1].forEach((c) => {
        const base = 65 + c * 85;

        svg += `

          <text x="5" y="${base - 10}"
            fill="white" font-size="12">

            ${c === 0 ? 'IN' : 'Q'}

          </text>

          <line x1="45" y1="${base}"
            x2="340" y2="${base}"
            stroke="#304a69"/>

        `;

        let d = '';

        historique.forEach((v, j) => {
          const x = 45 + j * pas;

          const y = base - (v[c + 1] ? 35 : 0);

          if (j === 0) {
            d += 'M' + x + ',' + y;
          } else {
            d += 'H' + x + 'V' + y;
          }
        });

        svg += `

          <path d="${d}"
            fill="none"
            stroke="${c === 0 ? '#60a5fa' : '#4ade80'}"
            stroke-width="3"/>

        `;
      });

      get('schema').innerHTML = svg;
    }

    function reset() {
      entree = false;
      sortie = false;
      et = 0;
      temps = 0;
      actif = false;

      historique.length = 0;

      memoriser();

      actualiser();
    }

    get('in').onclick = () => {
      entree = !entree;

      if (type === 'TON' && !entree) {
        et = 0;
        sortie = false;
      }

      if (type === 'TOF') {
        if (entree) {
          sortie = true;
          et = 0;
          actif = false;
        } else if (sortie) {
          et = 0;
          actif = true;
        }
      }

      if (type === 'TP' && entree && !actif) {
        et = 0;
        actif = true;
        sortie = true;
      }

      memoriser();

      actualiser();
    };

    get('tick').onclick = () => {
      const pt = Number(get('pt').value);

      if (!Number.isInteger(pt) || pt < 1 || pt > 60) {
        return;
      }

      temps++;

      if (type === 'TON' && entree) {
        et = Math.min(pt, et + 1);

        sortie = et >= pt;
      }

      if (type === 'TOF' && actif) {
        et = Math.min(pt, et + 1);

        if (et >= pt) {
          sortie = false;
          actif = false;
        }
      }

      if (type === 'TP' && actif) {
        et = Math.min(pt, et + 1);

        if (et >= pt) {
          sortie = false;
          actif = false;
        }
      }

      memoriser();

      actualiser();
    };

    get('reset').onclick = reset;

    get('pt').onchange = () => {
      if (!get('pt').checkValidity() || !get('pt').value) {
        get('pt').value = 5;
      }

      reset();
    };

    reset();
  }

  /* =================================
     COMPTEURS CTU ET CTD
     ================================= */

  function compteur(type) {
    let cv = 0;

    page(
      'Compteur ' + type,
      `

      <label for="pv">
        Valeur de présélection PV
      </label>

      <input id="pv" type="number"
        min="1" max="1000" step="1" value="10">

      ${bouton('pulse', 'Envoyer une impulsion')}

      ${bouton('reset', type === 'CTU' ? 'Reset' : 'Chargement PV')}

      <div id="resultat"></div>

      <div id="barre"></div>

    `
    );

    function pv() {
      const v = Number(get('pv').value);

      return Number.isInteger(v) && v >= 1 && v <= 1000 ? v : 10;
    }

    function actualiser() {
      const cible = pv();

      const q = type === 'CTU' ? cv >= cible : cv <= 0;

      get('resultat').innerHTML = `

        <div class="resultat">

          PV = ${cible}

          <br>

          CV = ${cv}

        </div>

        ${voyant('Sortie Q', q)}

      `;

      get('barre').innerHTML = `

        <div style="
          background:#304a69;
          height:24px;
          border-radius:8px;
          overflow:hidden;
          margin:20px 0;
        ">

          <div style="
            height:100%;
            width:${Math.min(100, (cv / cible) * 100)}%;
            background:#4ade80;
          "></div>

        </div>

      `;
    }

    function reset() {
      cv = type === 'CTU' ? 0 : pv();

      actualiser();
    }

    get('pulse').onclick = () => {
      if (type === 'CTU') {
        cv = Math.min(32767, cv + 1);
      } else {
        cv = Math.max(0, cv - 1);
      }

      actualiser();
    };

    get('reset').onclick = reset;

    get('pv').onchange = () => {
      get('pv').value = pv();

      reset();
    };

    reset();
  }

  /* =================================
     BASCULE RS PRIORITE RESET
     ================================= */

  function bascule() {
    let s = false;
    let r = false;
    let q = false;

    page(
      'Bascule RS',
      `

      <p>
        Bascule à priorité Reset.
      </p>

      ${bouton('set', 'Inverser SET')}

      ${bouton('reset', 'Inverser RESET')}

      <svg id="schema"
        viewBox="0 0 360 180"
        width="100%">
      </svg>

      <div id="resultat"></div>

    `
    );

    function actualiser() {
      if (r) {
        q = false;
      } else if (s) {
        q = true;
      }

      get('schema').innerHTML = `

        ${bloc(10, 20, 70, 40, 'S', s)}

        ${bloc(10, 110, 70, 40, 'R', r)}

        ${ligne(80, 40, 130, 40, s)}

        ${ligne(80, 130, 130, 130, r)}

        ${bloc(130, 20, 100, 130, 'RS', q)}

        ${ligne(230, 85, 270, 85, q)}

        ${bloc(270, 65, 70, 40, 'Q', q)}

      `;

      get('resultat').innerHTML =
        voyant('SET', s) + voyant('RESET', r) + voyant('Sortie mémorisée Q', q);
    }

    get('set').onclick = () => {
      s = !s;
      actualiser();
    };

    get('reset').onclick = () => {
      r = !r;
      actualiser();
    };

    actualiser();
  }

  /* =================================
     AUTOMATE PROGRAMMABLE
     ================================= */

  function automate() {
    const entrees = [false, false, false, false];

    page(
      'Automate programmable',
      `

      <p>
        Exemple de programme logique combinatoire.
      </p>

      ${entrees.map((v, i) => bouton('e' + i, 'Inverser I0.' + i)).join('')}

      <svg id="schema"
        viewBox="0 0 360 300"
        width="100%">
      </svg>

      <div class="formule">

        Q0.0 = I0.0 ET I0.1

        <br>

        Q0.1 = I0.2 OU I0.3

        <br>

        Q0.2 = NON I0.0

      </div>

      <div id="resultat"></div>

    `
    );

    function actualiser() {
      const sorties = [
        entrees[0] && entrees[1],

        entrees[2] || entrees[3],

        !entrees[0],
      ];

      let svg = `

        ${bloc(125, 20, 110, 250, 'API', true)}

      `;

      entrees.forEach((v, i) => {
        const y = 35 + i * 60;

        svg += `

          ${bloc(5, y, 65, 35, 'I0.' + i, v)}

          ${ligne(70, y + 17, 125, y + 17, v)}

        `;
      });

      sorties.forEach((v, i) => {
        const y = 65 + i * 75;

        svg += `

          ${ligne(235, y + 17, 280, y + 17, v)}

          ${bloc(280, y, 75, 35, 'Q0.' + i, v)}

        `;
      });

      get('schema').innerHTML = svg;

      get('resultat').innerHTML =
        entrees.map((v, i) => voyant('I0.' + i, v)).join('') +
        sorties.map((v, i) => voyant('Q0.' + i, v)).join('');
    }

    entrees.forEach((v, i) => {
      get('e' + i).onclick = () => {
        entrees[i] = !entrees[i];

        actualiser();
      };
    });

    actualiser();
  }

  /* =================================
     CONVOYEUR INDUSTRIEL
     ================================= */

  function convoyeur() {
    let marche = false;
    let position = 0;
    let nombre = 0;

    page(
      'Convoyeur industriel',
      `

      <svg id="schema"
        viewBox="0 0 360 220"
        width="100%">
      </svg>

      ${bouton('start', 'Marche')}

      ${bouton('stop', 'Arrêt')}

      ${bouton('avance', 'Avancer la pièce')}

      ${bouton('reset', 'Réinitialiser')}

      <div id="resultat"></div>

    `
    );

    function actualiser() {
      get('schema').innerHTML = `

        <rect x="20" y="110"
          width="320" height="40" rx="20"
          fill="#304a69" stroke="white"/>

        ${[40, 95, 150, 205, 260, 320]
          .map(
            (x) => `

          <circle cx="${x}" cy="130" r="15"
            fill="#192b44" stroke="#94a3b8"/>

        `
          )
          .join('')}

        <rect x="${25 + position * 2.7}" y="65"
          width="40" height="43"
          fill="#facc15" rx="3"/>

        <rect x="305" y="15"
          width="25" height="30"
          fill="${position >= 100 ? '#4ade80' : '#192b44'}"
          stroke="white"/>

        <text x="317" y="12"
          fill="white" text-anchor="middle"
          font-size="11">Capteur</text>

        ${bloc(110, 170, 140, 38, 'Moteur', marche)}

      `;

      get('resultat').innerHTML =
        voyant('Commande moteur', marche) +
        voyant('Capteur fin de course', position >= 100) +
        `

        <div class="resultat">

          Pièces comptées : ${nombre}

        </div>

      `;
    }

    get('start').onclick = () => {
      marche = true;
      actualiser();
    };

    get('stop').onclick = () => {
      marche = false;
      actualiser();
    };

    get('avance').onclick = () => {
      if (marche) {
        if (position >= 100) {
          position = 0;
        } else {
          position = Math.min(100, position + 20);

          if (position === 100) nombre++;
        }
      }

      actualiser();
    };

    get('reset').onclick = () => {
      marche = false;
      position = 0;
      nombre = 0;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     GRAFCET REMPLISSAGE DE CUVE
     ================================= */

  function cuve() {
    let etape = 0;

    let niveau = 0;

    page(
      'GRAFCET - Remplissage de cuve',
      `

      <svg id="schema"
        viewBox="0 0 360 330"
        width="100%">
      </svg>

      ${bouton('start', 'Départ cycle')}

      ${bouton('tick', 'Simuler un pas du cycle')}

      ${bouton('reset', 'Réinitialiser')}

      <div id="resultat"></div>

    `
    );

    function actualiser() {
      let svg = '';

      [0, 1, 2].forEach((n, i) => {
        const y = 20 + i * 110;

        svg += `

          <rect x="30" y="${y}"
            width="40" height="40"
            fill="${etape === n ? '#166534' : '#192b44'}"
            stroke="${couleur(etape === n)}"
            stroke-width="2"/>

          ${
            n === 0
              ? `

            <rect x="34" y="${y + 4}"
              width="32" height="32"
              fill="none" stroke="white"/>

          `
              : ''
          }

          <text x="50" y="${y + 25}"
            text-anchor="middle"
            fill="white" font-size="15">

            ${n}

          </text>

          ${ligne(70, y + 20, 85, y + 20)}

          ${bloc(
            85,
            y + 5,
            105,
            30,
            ['Attente', 'Remplissage', 'Vidange'][i],
            etape === n
          )}

        `;

        if (i < 2) {
          svg += `

            ${ligne(50, y + 40, 50, y + 110)}

            ${ligne(38, y + 75, 62, y + 75)}

            <text x="73" y="${y + 79}"
              fill="#facc15" font-size="10">

              ${i === 0 ? 'Départ cycle' : 'Niveau haut'}

            </text>

          `;
        }
      });

      svg += `

        <path d="M50 280 V310 H10 V40 H30"
          stroke="#94a3b8" stroke-width="2"
          fill="none"/>

        ${ligne(30, 310, 55, 310)}

        <text x="70" y="315"
          fill="#facc15" font-size="10">
          Niveau bas
        </text>

        <rect x="230"
          y="${260 - niveau * 1.6}"
          width="105"
          height="${niveau * 1.6}"
          fill="#0284c7"/>

        <path d="M230 95 V260 H335 V95"
          fill="none" stroke="white"
          stroke-width="3"/>

        ${ligne(282, 20, 282, 95, etape === 1)}

        ${bloc(257, 45, 50, 25, 'EV1', etape === 1)}

        ${ligne(282, 260, 282, 310, etape === 2)}

        ${bloc(257, 280, 50, 25, 'EV2', etape === 2)}

        <text x="282" y="180"
          text-anchor="middle"
          fill="white" font-size="20">

          ${niveau} %

        </text>

      `;

      get('schema').innerHTML = svg;

      get('resultat').innerHTML = `

        <div class="resultat">

          Étape active : ${etape}

          <br>

          Niveau : ${niveau} %

        </div>

        ${voyant('EV1 Remplissage', etape === 1)}

        ${voyant('EV2 Vidange', etape === 2)}

        ${voyant('Capteur haut', niveau === 100)}

        ${voyant('Capteur bas', niveau === 0)}

      `;
    }

    get('start').onclick = () => {
      if (etape === 0) etape = 1;

      actualiser();
    };

    get('tick').onclick = () => {
      if (etape === 1) {
        niveau = Math.min(100, niveau + 20);

        if (niveau === 100) etape = 2;
      } else if (etape === 2) {
        niveau = Math.max(0, niveau - 20);

        if (niveau === 0) etape = 0;
      }

      actualiser();
    };

    get('reset').onclick = () => {
      etape = 0;
      niveau = 0;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     FEUX TRICOLORES
     ================================= */

  function feux() {
    let etape = 0;

    let temps = 0;

    const durees = [10, 3, 10];

    const noms = ['VERT', 'ORANGE', 'ROUGE'];

    page(
      'Feux tricolores',
      `

      <svg id="schema"
        viewBox="0 0 360 300"
        width="100%">
      </svg>

      ${bouton('tick', 'Avancer de 1 seconde')}

      ${bouton('reset', 'Réinitialiser')}

      <div id="resultat"></div>

      <p>
        Cycle simplifié d'un feu unique.
        Ne représente pas la gestion réelle
        d'un carrefour routier.
      </p>

    `
    );

    function actualiser() {
      const couleurs = ['#ef4444', '#f59e0b', '#22c55e'];

      get('schema').innerHTML = `

        <rect x="120" y="10"
          width="120" height="260" rx="20"
          fill="#192b44"
          stroke="#94a3b8" stroke-width="3"/>

        ${[2, 1, 0]
          .map(
            (e, i) => `

          <circle cx="180" cy="${60 + i * 80}"
            r="29"
            fill="${couleurs[i]}"
            opacity="${etape === e ? 1 : 0.15}"/>

        `
          )
          .join('')}

        <text x="180" y="292"
          text-anchor="middle"
          fill="#facc15" font-size="15">

          ${noms[etape]}

        </text>

      `;

      get('resultat').innerHTML = `

        <div class="resultat">

          Étape : ${noms[etape]}

          <br>

          Temps écoulé : ${temps} s

          <br>

          Temps restant : ${durees[etape] - temps} s

        </div>

        ${voyant('Feu vert', etape === 0)}

        ${voyant('Feu orange', etape === 1)}

        ${voyant('Feu rouge', etape === 2)}

      `;
    }

    get('tick').onclick = () => {
      temps++;

      if (temps >= durees[etape]) {
        temps = 0;

        etape = (etape + 1) % 3;
      }

      actualiser();
    };

    get('reset').onclick = () => {
      etape = 0;

      temps = 0;

      actualiser();
    };

    actualiser();
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
