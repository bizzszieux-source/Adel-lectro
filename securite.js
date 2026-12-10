import { ouvrirProtections } from './protections.js';

export function ouvrirSecurite(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const fmt = (n) =>
    n.toLocaleString('fr-FR', {
      maximumFractionDigits: 3,
    });

  const inrs = 'https://www.inrs.fr/risques/electriques/';

  const afnor = 'https://www.afnor.org/';

  /* =================================
     OUTILS COMMUNS
     ================================= */

  function page(titre, contenu) {
    afficherPage(`

      <button class="btn" id="retour">
        ← Normes et sécurité
      </button>

      <h2>${titre}</h2>

      <div class="calculateur">

        ${contenu}

        <p class="note">
          Support pédagogique.
          Ne remplace pas les textes applicables,
          les procédures de sécurité,
          l'analyse des risques ou l'habilitation.
        </p>

      </div>

    `);

    get('retour').onclick = menu;
  }

  function lien(url, titre) {
    return `
      <p>
        <a href="${url}"
          target="_blank"
          rel="noopener noreferrer"
          style="color:#60a5fa">
          ${titre}
        </a>
      </p>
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
                  padding:10px;
                  color:#facc15;
                  text-align:left;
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

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const modules = [
      ['📘', 'NF C 15-100', norme15100],

      ['📕', 'NF C 18-510', norme18510],

      ['🪪', 'Habilitations électriques', habilitations],

      ['🔒', 'Consignation électrique', consignation],

      ['🌍', 'Régime TT', () => regime('TT')],

      ['🌍', 'Régime TN', () => regime('TN')],

      ['🌍', 'Régime IT', () => regime('IT')],

      ['🛡️', 'Protection différentielle', differentiel],

      ['💧', 'Indices IP', indiceIP],

      ['🔨', 'Indices IK', indiceIK],

      ['📋', 'Classes électriques', classes],

      ['🧤', 'EPI', epi],

      ['🚧', 'EPC', epc],

      ['⚡', 'Risques électriques', risques],

      ['⚠️', 'Signalisation de sécurité', signalisation],

      [
        '🔌',
        'Protections électriques',
        () => {
          ouvrirProtections(afficherPage, menu);
        },
      ],
    ];

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>🛡️ Normes et sécurité électrique</h2>

      <p class="description">
        Prévention, habilitations, protection
        des personnes et des installations.
      </p>

      <div class="modules">

        ${modules
          .map(
            ([icone, nom], i) => `

          <button class="module" data-securite="${i}">

            <span class="icone">${icone}</span>

            <h3>${nom}</h3>

          </button>

        `
          )
          .join('')}

      </div>

      <p class="note">
        Documentation pédagogique non exhaustive.
        Vérifiez les référentiels en vigueur.
      </p>

    `);

    get('retour').onclick = accueil;

    document.querySelectorAll('[data-securite]').forEach((b) => {
      b.onclick = () => modules[Number(b.dataset.securite)][2]();
    });
  }

  /* =================================
     NF C 15-100
     ================================= */

  function norme15100() {
    page(
      'NF C 15-100',
      `

      <h3>Installations électriques basse tension</h3>

      <p>
        La série NF C 15-100 traite de la
        conception et de la réalisation des
        installations électriques basse tension.
      </p>

      <h3>Principaux domaines</h3>

      <ul>

        <li>Protection contre les chocs électriques.</li>

        <li>Protection contre les surintensités.</li>

        <li>Choix des matériels électriques.</li>

        <li>Dimensionnement des canalisations.</li>

        <li>Mise à la terre.</li>

        <li>Liaisons équipotentielles.</li>

        <li>Vérification des installations.</li>

        <li>Efficacité énergétique.</li>

      </ul>

      <h3>Évolution du référentiel</h3>

      <p>
        Une nouvelle organisation en série
        de normes a été publiée en 2024.
        Les textes applicables dépendent notamment
        de la nature et de la date du projet.
      </p>

      <p>
        Cette fiche ne reproduit pas
        les prescriptions détaillées des normes.
      </p>

      ${lien(afnor, 'Consulter le site officiel AFNOR')}

    `
    );
  }

  /* =================================
     NF C 18-510
     ================================= */

  function norme18510() {
    page(
      'NF C 18-510',
      `

      <h3>Prévention du risque électrique</h3>

      <p>
        Ce référentiel concerne les opérations
        sur les installations électriques
        ou dans leur environnement.
      </p>

      <h3>Notions principales</h3>

      <ul>

        <li>Identification des risques.</li>

        <li>Domaines de tension.</li>

        <li>Zones d'environnement électrique.</li>

        <li>Habilitations électriques.</li>

        <li>Organisation des opérations.</li>

        <li>Consignation et mise en sécurité.</li>

        <li>Protection individuelle et collective.</li>

      </ul>

      <p>
        L'habilitation est délivrée par
        l'employeur dans un périmètre défini.
        Une formation seule ne constitue
        pas un titre d'habilitation.
      </p>

      ${lien(
        inrs + 'habilitation-electrique.html',
        'INRS : habilitation électrique'
      )}

      ${lien(afnor, 'Référentiels AFNOR')}

    `
    );
  }

  /* =================================
     HABILITATIONS ELECTRIQUES
     ================================= */

  function habilitations() {
    const donnees = [
      ['B0', 'Opérations non électriques en BT'],

      ['H0', 'Opérations non électriques en HT'],

      ['H0V', 'Opérations non électriques avec voisinage HT autorisé'],

      ['B1', 'Exécutant de travaux électriques BT'],

      ['B1V', 'Exécutant BT avec attribut voisinage'],

      ['B2', 'Chargé de travaux électriques BT'],

      ['B2V', 'Chargé de travaux BT avec attribut voisinage'],

      ['BR', 'Chargé d’intervention générale BT'],

      ['BS', 'Chargé d’intervention élémentaire BT'],

      ['BC', 'Chargé de consignation BT'],

      ['BE Manœuvre', 'Manœuvres électriques'],

      ['BE Mesurage', 'Opérations de mesurage'],

      ['BE Vérification', 'Opérations de vérification'],

      ['BE Essai', 'Opérations d’essai'],

      ['H1', 'Exécutant de travaux électriques HT'],

      ['H2', 'Chargé de travaux électriques HT'],

      ['HC', 'Chargé de consignation HT'],
    ];

    page(
      'Habilitations électriques',
      `

      <label for="recherche">
        Rechercher un symbole
      </label>

      <input id="recherche"
        type="text"
        placeholder="Exemple : BR">

      <div id="liste"></div>

      <h3>Signification générale</h3>

      ${tableau(
        ['Caractère', 'Signification'],
        [
          ['B', 'Basse et très basse tension'],

          ['H', 'Haute tension'],

          ['0', 'Opérations non électriques'],

          ['1', 'Exécutant'],

          ['2', 'Chargé de travaux'],

          ['C', 'Consignation'],

          ['R', 'Intervention générale BT'],

          ['S', 'Intervention élémentaire BT'],

          ['E', 'Opération spécifique'],

          ['V', 'Attribut de voisinage'],
        ]
      )}

      <p class="note">
        Liste non exhaustive.
        Ces résumés ne définissent pas à eux seuls
        les opérations autorisées.
      </p>

      ${lien(
        inrs + 'habilitation-electrique.html',
        'Consulter les informations INRS'
      )}

    `
    );

    function actualiser() {
      const recherche = get('recherche').value.toLowerCase();

      const selection = donnees.filter((d) =>
        d.join(' ').toLowerCase().includes(recherche)
      );

      get('liste').innerHTML = tableau(
        ['Symbole', 'Fonction générale'],
        selection
      );
    }

    get('recherche').oninput = actualiser;

    actualiser();
  }

  /* =================================
     CONSIGNATION
     ================================= */

  function consignation() {
    page(
      'Consignation électrique',
      `

      <h3>Objectif</h3>

      <p>
        Empêcher la présence ou la réapparition
        d'une tension dangereuse pendant
        une opération nécessitant une mise
        en sécurité électrique.
      </p>

      <h3>Notions à connaître</h3>

      ${tableau(
        ['Notion', 'Objectif pédagogique'],
        [
          ['Séparation', 'Isoler électriquement les sources concernées.'],

          ['Condamnation', 'Empêcher une remise sous tension intempestive.'],

          [
            'Identification',
            'S’assurer que la partie concernée est correctement repérée.',
          ],

          ['VAT', 'Vérification d’absence de tension avec le matériel adapté.'],

          [
            'MALT et CC',
            'Mise à la terre et en court-circuit lorsque les prescriptions l’exigent.',
          ],
        ]
      )}

      <h3>Responsabilités</h3>

      <p>
        Les opérations doivent être réalisées
        par les personnes autorisées,
        conformément aux procédures applicables.
      </p>

      <p style="color:#facc15">
        Cette fiche présente le vocabulaire.
        Elle ne constitue pas une procédure
        opérationnelle de consignation.
      </p>

      ${lien(
        inrs + 'operations-installations.html',
        'INRS : opérations électriques'
      )}

    `
    );
  }

  /* =================================
     REGIMES DE NEUTRE TT TN IT
     ================================= */

  function regime(type) {
    const descriptions = {
      TT: `
        Le point neutre de la source est relié
        à la terre. Les masses de l'installation
        sont reliées à une prise de terre.
        La protection différentielle joue
        généralement un rôle essentiel.
      `,

      TN: `
        Un point de la source est relié à la terre.
        Les masses sont reliées à ce point
        par des conducteurs de protection.
        La coupure automatique dépend des
        caractéristiques de la boucle de défaut
        et des protections.
      `,

      IT: `
        La source est isolée de la terre
        ou reliée par une impédance.
        Les masses sont mises à la terre.
        Le premier défaut d'isolement
        doit être signalé et traité selon
        les prescriptions applicables.
      `,
    };

    const terre = (x, y) => `

      <path d="M${x} ${y}
        V${y + 15}
        M${x - 20} ${y + 15}
        H${x + 20}
        M${x - 12} ${y + 23}
        H${x + 12}
        M${x - 5} ${y + 31}
        H${x + 5}"
        stroke="#4ade80"
        stroke-width="2"
        fill="none"/>

    `;

    page(
      'Schéma de liaison à la terre ' + type,
      `

      <svg viewBox="0 0 360 300"
        width="100%">

        <rect x="20" y="20"
          width="100" height="90"
          rx="8"
          fill="#192b44"
          stroke="#94a3b8"/>

        <text x="70" y="53"
          text-anchor="middle"
          fill="white"
          font-size="13">
          Source
        </text>

        <text x="70" y="75"
          text-anchor="middle"
          fill="#facc15">
          3~
        </text>

        ${[40, 60, 80]
          .map(
            (y, i) => `

          <path d="M120 ${y} H260"
            stroke="#fb923c"
            stroke-width="2"/>

          <text x="185" y="${y - 5}"
            fill="white"
            font-size="10">
            L${i + 1}
          </text>

        `
          )
          .join('')}

        <path d="M120 100 H260"
          stroke="#60a5fa"
          stroke-width="2"/>

        <text x="185" y="96"
          fill="#60a5fa"
          font-size="10">
          N
        </text>

        <rect x="260" y="20"
          width="80" height="150"
          rx="8"
          fill="#192b44"
          stroke="#94a3b8"/>

        <text x="300" y="65"
          fill="white"
          text-anchor="middle"
          font-size="12">
          Récepteur
        </text>

        <text x="300" y="150"
          fill="#4ade80"
          text-anchor="middle"
          font-size="12">
          Masse
        </text>

        ${
          type === 'IT'
            ? `

          <path d="M120 100 H140 V145"
            stroke="#94a3b8"
            stroke-width="2"
            fill="none"/>

          <rect x="130" y="145"
            width="20" height="45"
            fill="#192b44"
            stroke="#facc15"/>

          <text x="165" y="170"
            fill="#facc15"
            font-size="12">
            Z
          </text>

          <path d="M140 190 V215"
            stroke="#94a3b8"/>

          ${terre(140, 215)}

        `
            : `

          <path d="M120 100 H140 V215"
            stroke="#4ade80"
            stroke-width="2"
            fill="none"/>

          ${terre(140, 215)}

        `
        }

        <path d="M300 170 V215"
          stroke="#4ade80"
          stroke-width="3"/>

        ${
          type === 'TN'
            ? `

          <path d="M140 215 H300"
            stroke="#4ade80"
            stroke-width="3"/>

          <text x="220" y="207"
            fill="#4ade80"
            font-size="12"
            text-anchor="middle">
            PE
          </text>

        `
            : terre(300, 215)
        }

        <text x="180" y="285"
          fill="#facc15"
          font-size="18"
          font-weight="bold"
          text-anchor="middle">
          ${type === 'TN' ? 'TN-S' : type}
        </text>

      </svg>

      <h3>Principe</h3>

      <p>${descriptions[type]}</p>

      ${
        type === 'TN'
          ? `

        <h3>Variantes</h3>

        ${tableau(
          ['Régime', 'Caractéristique'],
          [
            ['TN-S', 'N et PE séparés'],

            ['TN-C', 'Fonctions N et PE combinées dans le PEN'],

            ['TN-C-S', 'Combinaison des deux configurations'],
          ]
        )}

      `
          : ''
      }

      ${
        type === 'IT'
          ? `

        <h3>Surveillance</h3>

        <p>
          Le contrôleur permanent d'isolement
          permet de surveiller l'isolement
          du réseau dans les configurations concernées.
        </p>

      `
          : ''
      }

      <p class="note">
        Schéma de principe simplifié.
        Les protections et les conditions
        de coupure ne sont pas représentées.
        En IT, la variante avec impédance
        de liaison à la terre est illustrée.
      </p>

    `
    );
  }

  /* =================================
     PROTECTION DIFFERENTIELLE
     ================================= */

  function differentiel() {
    let declenche = false;

    page(
      'Protection différentielle',
      `

      <label for="seuil">
        Sensibilité nominale IΔn
      </label>

      <select id="seuil">

        <option value="30">30 mA</option>

        <option value="100">100 mA</option>

        <option value="300">300 mA</option>

        <option value="500">500 mA</option>

      </select>

      <label for="charge">
        Courant de phase (A)
      </label>

      <input id="charge"
        type="range"
        min="1" max="32"
        step="1" value="10">

      <label for="fuite">
        Courant de fuite simulé (mA)
      </label>

      <input id="fuite"
        type="range"
        min="0" max="600"
        step="5" value="0">

      <svg id="schema"
        viewBox="0 0 360 300"
        width="100%">
      </svg>

      <div class="formule">
        IΔ = |IL − IN|
      </div>

      <div class="resultat" id="resultat"></div>

      <button class="btn calculer" id="reset">
        Réarmer le simulateur
      </button>

      <p class="note">
        Modèle idéal à seuil fixe.
        Il ne reproduit pas les tolérances,
        formes de courant résiduel ou délais
        de déclenchement d'un DDR réel.
      </p>

    `
    );

    function actualiser() {
      const seuil = Number(get('seuil').value);

      const i = Number(get('charge').value);

      const fuite = Number(get('fuite').value);

      if (fuite >= seuil) {
        declenche = true;
      }

      const couleur = declenche ? '#fb7185' : '#4ade80';

      get('schema').innerHTML = `

        <text x="100" y="20"
          text-anchor="middle"
          fill="#fb923c">
          Phase
        </text>

        <text x="200" y="20"
          text-anchor="middle"
          fill="#60a5fa">
          Neutre
        </text>

        <rect x="60" y="35"
          width="180" height="145"
          rx="8"
          fill="#192b44"
          stroke="#94a3b8"/>

        <path d="M100 25 V60
                 M200 25 V60"
          stroke="#94a3b8"
          stroke-width="3"/>

        <path d="M100 60
                 L${declenche ? 120 : 100} 95
                 M200 60
                 L${declenche ? 220 : 200} 95"
          stroke="${couleur}"
          stroke-width="3"/>

        <ellipse cx="150" cy="125"
          rx="85" ry="25"
          fill="none"
          stroke="#facc15"
          stroke-width="8"/>

        <path d="M100 95 V210"
          stroke="#fb923c"
          stroke-width="3"/>

        <path d="M200 95 V210"
          stroke="#60a5fa"
          stroke-width="3"/>

        <text x="150" y="165"
          text-anchor="middle"
          fill="#facc15"
          font-size="12">
          Tore différentiel
        </text>

        <rect x="75" y="210"
          width="150" height="50"
          rx="6"
          fill="${declenche ? '#192b44' : '#166534'}"
          stroke="#94a3b8"/>

        <text x="150" y="240"
          text-anchor="middle"
          fill="white">
          Récepteur
        </text>

        <path d="M225 235 H300 V260
                 M280 260 H320
                 M288 269 H312
                 M295 278 H305"
          fill="none"
          stroke="#facc15"
          stroke-width="2"
          stroke-dasharray="4 3"/>

        <text x="285" y="205"
          text-anchor="middle"
          fill="#facc15"
          font-size="12">
          ${fuite} mA
        </text>

        <text x="290" y="65"
          text-anchor="middle"
          fill="white"
          font-size="13">
          DDR
        </text>

        <text x="290" y="85"
          text-anchor="middle"
          fill="#facc15">
          ${seuil} mA
        </text>

        <text x="290" y="120"
          text-anchor="middle"
          fill="${couleur}"
          font-size="11">
          ${declenche ? 'OUVERT' : 'FERMÉ'}
        </text>

      `;

      get('resultat').innerHTML = `

        <p>
          Phase avant coupure : ${fmt(i)} A
        </p>

        <p>
          Neutre avant coupure :
          ${fmt(i - fuite / 1000)} A
        </p>

        <p>
          Courant différentiel présumé :
          ${fuite} mA
        </p>

        <p>
          Sensibilité nominale : ${seuil} mA
        </p>

        <p style="color:${couleur}">

          ${
            declenche
              ? 'DDR déclenché dans le modèle'
              : 'DDR fermé dans le modèle'
          }

        </p>

        <p>
          Courant de phase effectif :
          ${declenche ? 0 : fmt(i)} A
        </p>

      `;
    }

    ['seuil', 'charge', 'fuite'].forEach((id) => {
      get(id).oninput = actualiser;
    });

    get('reset').onclick = () => {
      declenche = false;

      actualiser();
    };

    actualiser();
  }

  /* =================================
     DECODEUR IP
     ================================= */

  function indiceIP() {
    const solides = [
      'Non protégé',

      'Corps solides de diamètre ≥ 50 mm',

      'Corps solides de diamètre ≥ 12,5 mm',

      'Corps solides de diamètre ≥ 2,5 mm',

      'Corps solides de diamètre ≥ 1 mm',

      'Protection contre les poussières',

      'Étanche aux poussières',
    ];

    const liquides = [
      'Non protégé',

      'Chutes verticales de gouttes',

      'Gouttes avec inclinaison jusqu’à 15°',

      'Eau en pluie jusqu’à 60° de la verticale',

      'Projections d’eau de toutes directions',

      'Jets d’eau',

      'Jets d’eau puissants',

      'Immersion temporaire',

      'Immersion prolongée selon conditions spécifiées',

      'Jets à haute pression et haute température',
    ];

    function options(liste, selection) {
      return (
        liste
          .map(
            (t, i) => `

        <option value="${i}"
          ${i === selection ? 'selected' : ''}>
          ${i} — ${t}
        </option>

      `
          )
          .join('') + '<option value="X">X — Non spécifié</option>'
      );
    }

    page(
      'Décodeur des indices IP',
      `

      <label for="ip1">
        Premier chiffre : corps solides
      </label>

      <select id="ip1">

        ${options(solides, 5)}

      </select>

      <label for="ip2">
        Deuxième chiffre : eau
      </label>

      <select id="ip2">

        ${options(liquides, 5)}

      </select>

      <div class="resultat" id="resultat"></div>

      <p class="note">
        Référentiel IEC 60529.
        Les conditions d'essai et les lettres
        additionnelles ne sont pas détaillées.
        Les indices d'immersion ne garantissent
        pas automatiquement la protection
        contre les jets d'eau.
      </p>

      ${lien(
        'https://www.se.com/fr/fr/faqs/FA17585/',
        'Documentation technique IP et IK'
      )}

    `
    );

    function actualiser() {
      const a = get('ip1').value;

      const b = get('ip2').value;

      get('resultat').innerHTML = `

        <h2 style="font-size:38px">

          IP<span style="color:#facc15">${a}</span><span
          style="color:#60a5fa">${b}</span>

        </h2>

        <h3>Corps solides</h3>

        <p>${a === 'X' ? 'Non spécifié' : solides[a]}</p>

        <h3>Liquides</h3>

        <p>${b === 'X' ? 'Non spécifié' : liquides[b]}</p>

      `;
    }

    get('ip1').onchange = actualiser;

    get('ip2').onchange = actualiser;

    actualiser();
  }

  /* =================================
     DECODEUR IK
     ================================= */

  function indiceIK() {
    const energies = [0, 0.14, 0.2, 0.35, 0.5, 0.7, 1, 2, 5, 10, 20];

    page(
      'Décodeur des indices IK',
      `

      <label for="ik">
        Indice de protection mécanique
      </label>

      <select id="ik">

        ${energies
          .map(
            (e, i) => `

          <option value="${i}"
            ${i === 8 ? 'selected' : ''}>

            IK${String(i).padStart(2, '0')}

          </option>

        `
          )
          .join('')}

      </select>

      <div class="resultat" id="resultat"></div>

      <svg id="graphique"
        viewBox="0 0 340 260"
        width="100%">
      </svg>

      ${tableau(
        ['Indice', 'Énergie de choc'],
        energies.map((e, i) => [
          'IK' + String(i).padStart(2, '0'),

          i === 0 ? 'Non protégé' : fmt(e) + ' J',
        ])
      )}

      <p class="note">
        Échelle usuelle IK00 à IK10.
        La conformité nécessite les essais
        et conditions définis dans le référentiel.
      </p>

    `
    );

    function actualiser() {
      const i = Number(get('ik').value);

      get('resultat').innerHTML = `

        <h2>IK${String(i).padStart(2, '0')}</h2>

        <p>

          ${
            i === 0
              ? 'Non protégé'
              : 'Énergie de choc : ' + fmt(energies[i]) + ' J'
          }

        </p>

      `;

      get('graphique').innerHTML = energies
        .map(
          (e, j) => `

          <text x="8" y="${20 + j * 22}"
            fill="white"
            font-size="10">
            IK${String(j).padStart(2, '0')}
          </text>

          <rect x="55" y="${9 + j * 22}"
            width="${(e / 20) * 235}"
            height="14"
            rx="3"
            fill="${j === i ? '#facc15' : '#60a5fa'}"/>

          <text x="${65 + (e / 20) * 235}"
            y="${20 + j * 22}"
            fill="white"
            font-size="10">
            ${j === 0 ? '—' : fmt(e) + ' J'}
          </text>

        `
        )
        .join('');
    }

    get('ik').onchange = actualiser;

    actualiser();
  }

  /* =================================
     CLASSES ELECTRIQUES
     ================================= */

  function classes() {
    page(
      'Classes de protection électrique',
      `

      ${tableau(
        ['Classe', 'Principe de protection'],
        [
          [
            'Classe I',
            'Isolation principale et liaison des masses au conducteur de protection.',
          ],

          ['Classe II', 'Isolation double ou renforcée.'],

          [
            'Classe III',
            'Protection reposant sur une alimentation en très basse tension de sécurité, selon les conditions applicables.',
          ],
        ]
      )}

      <h3>Symboles pédagogiques</h3>

      <svg viewBox="0 0 340 180"
        width="100%">

        <path d="M55 25 V70
                 M25 70 H85
                 M35 83 H75
                 M45 96 H65"
          stroke="#4ade80"
          stroke-width="3"
          fill="none"/>

        <rect x="132" y="30"
          width="76" height="76"
          stroke="white"
          stroke-width="3"
          fill="none"/>

        <rect x="148" y="46"
          width="44" height="44"
          stroke="white"
          stroke-width="3"
          fill="none"/>

        <path d="M285 22
                 L330 68
                 L285 114
                 L240 68 Z"
          stroke="white"
          stroke-width="3"
          fill="none"/>

        <text x="285" y="79"
          fill="white"
          font-size="25"
          text-anchor="middle">
          III
        </text>

        ${['Classe I', 'Classe II', 'Classe III']
          .map(
            (t, i) => `

          <text x="${55 + i * 115}" y="150"
            text-anchor="middle"
            font-size="12"
            fill="#facc15">
            ${t}
          </text>

        `
          )
          .join('')}

      </svg>

      <p class="note">
        Le symbole de terre présenté en classe I
        représente le principe de liaison
        au conducteur de protection.
      </p>

    `
    );
  }

  /* =================================
     EQUIPEMENTS DE PROTECTION
     ================================= */

  function epi() {
    page(
      'Équipements de protection individuelle',
      `

      <p>
        Les EPI réduisent l'exposition
        individuelle à certains risques.
        Ils sont sélectionnés selon l'analyse
        de risques et les conditions d'utilisation.
      </p>

      ${tableau(
        ['Équipement', 'Fonction générale'],
        [
          ['Gants isolants', 'Protection adaptée au risque électrique.'],

          ['Écran facial', 'Protection du visage selon les risques.'],

          ['Casque adapté', 'Protection de la tête.'],

          [
            'Vêtements de protection',
            'Protection adaptée notamment au risque d’arc.',
          ],

          [
            'Chaussures adaptées',
            'Protection selon les caractéristiques déclarées.',
          ],
        ]
      )}

      <p>
        Vérifier l'état, les caractéristiques,
        les contrôles requis et les conditions
        d'utilisation des équipements.
      </p>

      ${lien(inrs, 'INRS : prévention du risque électrique')}

    `
    );
  }

  function epc() {
    page(
      'Équipements de protection collective',
      `

      <p>
        Les mesures collectives visent à protéger
        les personnes présentes dans une zone.
      </p>

      ${tableau(
        ['Équipement ou mesure', 'Objectif'],
        [
          ['Barrières', 'Limiter l’accès à une zone dangereuse.'],

          ['Écrans isolants', 'Réduire le risque de contact.'],

          ['Enveloppes', 'Empêcher l’accès aux parties dangereuses.'],

          ['Balisage', 'Délimiter et signaler une zone.'],

          [
            'Dispositifs de condamnation',
            'Prévenir une manœuvre intempestive.',
          ],
        ]
      )}

      <p>
        La suppression du danger et les mesures
        de protection collective sont prioritaires
        lorsque cela est possible.
      </p>

      ${lien(inrs, 'INRS : prévention du risque électrique')}

    `
    );
  }

  /* =================================
     RISQUES ELECTRIQUES
     ================================= */

  function risques() {
    page(
      'Risques électriques',
      `

      <h3>Électrisation</h3>

      <p>
        Passage d'un courant électrique
        dans le corps humain.
      </p>

      <h3>Électrocution</h3>

      <p>
        Électrisation entraînant le décès.
      </p>

      <h3>Arc électrique</h3>

      <p>
        Phénomène pouvant provoquer des brûlures
        graves, des projections, des lésions
        oculaires et des incendies.
      </p>

      <h3>Facteurs influençant la gravité</h3>

      <ul>

        <li>Intensité et nature du courant.</li>

        <li>Durée du passage du courant.</li>

        <li>Trajet dans le corps.</li>

        <li>Conditions de contact.</li>

        <li>État de l'environnement.</li>

      </ul>

      <h3>En cas d'accident</h3>

      <p style="color:#facc15">
        Ne pas toucher une victime encore
        en contact avec une source électrique.
        Éviter toute exposition au danger
        et faire alerter les secours.
      </p>

      <div class="resultat">

        112 — Urgences européennes

        <br>

        15 — SAMU

        <br>

        18 — Sapeurs-pompiers

      </div>

      ${lien(inrs, 'INRS : risques électriques')}

    `
    );
  }

  /* =================================
     SIGNALISATION DE SECURITE
     ================================= */

  function signalisation() {
    page(
      'Signalisation de sécurité',
      `

      <div style="
        display:grid;
        grid-template-columns:
          repeat(auto-fit,minmax(130px,1fr));
        gap:15px;
      ">

        ${[
          ['Danger électrique', '#facc15', 'triangle'],

          ['Interdiction', '#ef4444', 'interdit'],

          ['Obligation', '#2563eb', 'obligation'],

          ['Secours', '#16a34a', 'secours'],

          ['Incendie', '#dc2626', 'incendie'],
        ]
          .map(
            ([nom, c, type]) => `

          <div style="
            text-align:center;
            padding:10px;
            background:#192b44;
            border-radius:10px;
          ">

            <svg viewBox="0 0 100 100"
              width="100%">

              ${
                type === 'triangle'
                  ? `

                <path d="M50 8 L95 90 H5 Z"
                  fill="${c}"
                  stroke="black"
                  stroke-width="4"/>

                <path d="M55 28 L33 58
                         H49 L43 80
                         L70 47 H53 Z"
                  fill="black"/>

              `
                  : type === 'interdit'
                  ? `

                <circle cx="50" cy="50"
                  r="40"
                  fill="white"
                  stroke="${c}"
                  stroke-width="10"/>

                <path d="M22 22 L78 78"
                  stroke="${c}"
                  stroke-width="9"/>

              `
                  : type === 'obligation'
                  ? `

                <circle cx="50" cy="50"
                  r="44"
                  fill="${c}"/>

                <path d="M50 22 V59"
                  stroke="white"
                  stroke-width="10"/>

                <circle cx="50" cy="76"
                  r="5"
                  fill="white"/>

              `
                  : `

                <rect x="8" y="8"
                  width="84" height="84"
                  rx="3"
                  fill="${c}"/>

                ${
                  type === 'secours'
                    ? `

                  <path d="M50 25 V75
                           M25 50 H75"
                    stroke="white"
                    stroke-width="13"/>

                `
                    : `

                  <path d="M50 18
                           C70 40 77 48 73 66
                           C68 90 30 88 25 65
                           C20 49 42 40 50 18Z"
                    fill="white"/>

                `
                }

              `
              }

            </svg>

            <h3>${nom}</h3>

          </div>

        `
          )
          .join('')}

      </div>

      <p class="note">
        Illustrations des familles de signalisation.
        Certains dessins sont génériques et
        ne sont pas des pictogrammes certifiés
        pour une utilisation professionnelle.
      </p>

    `
    );
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
