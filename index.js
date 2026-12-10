import { ouvrirAlternatif } from './alternatif.js';
import { ouvrirDimensionnement } from './dimensionnement.js';
import { ouvrirProtections } from './protections.js';
import { ouvrirMachines } from './machines.js';
import { ouvrirSimulateurs } from './simulateurs.js';
import { ouvrirSchemas } from './schemas.js';
import { ouvrirAutomatismes } from './automatismes.js';
import { ouvrirEnergies } from './energies.js';
import { ouvrirSecurite } from './securite.js';
import { ouvrirMaintenance } from './maintenance.js';
import { ouvrirCours } from './cours.js';
import { ouvrirQCM } from './qcm.js';

const app = document.getElementById('app');

const modules = [
  ['🧮', 'Calculs électriques'],
  ['⚡', 'Monophasé et triphasé'],
  ['📐', 'Dimensionnement'],
  ['⚙️', 'Machines électriques'],
  ['📊', 'Simulateurs électriques'],
  ['🔌', 'Schémas électriques'],
  ['🤖', 'Automatismes industriels'],
  ['☀️', 'Énergies renouvelables'],
  ['🛡️', 'Normes et sécurité'],
  ['🔧', 'Maintenance électrique'],
  ['📚', 'Cours et formations'],
  ['📝', 'QCM et exercices'],
];

/* CONFIGURATION DES CALCULATEURS */

const calculs = [
  {
    nom: 'Tension électrique',
    icone: '⚡',
    formule: 'U = R × I',
    champs: [
      ['Résistance R', 'Ω'],
      ['Intensité I', 'A'],
    ],
    unite: 'V',
    calcul: (v) => v[0] * v[1],
  },

  {
    nom: 'Intensité électrique',
    icone: '🔌',
    formule: 'I = U / R',
    champs: [
      ['Tension U', 'V'],
      ['Résistance R', 'Ω'],
    ],
    unite: 'A',
    diviseur: 1,
    calcul: (v) => v[0] / v[1],
  },

  {
    nom: 'Résistance électrique',
    icone: '📐',
    formule: 'R = U / I',
    champs: [
      ['Tension U', 'V'],
      ['Intensité I', 'A'],
    ],
    unite: 'Ω',
    diviseur: 1,
    calcul: (v) => v[0] / v[1],
  },

  {
    nom: 'Puissance en continu',
    icone: '🔋',
    formule: 'P = U × I',
    champs: [
      ['Tension U', 'V'],
      ['Intensité I', 'A'],
    ],
    unite: 'W',
    calcul: (v) => v[0] * v[1],
  },

  {
    nom: 'Puissance monophasée',
    icone: '📊',
    formule: 'P = U × I × cos φ',
    champs: [
      ['Tension efficace U', 'V'],
      ['Intensité efficace I', 'A'],
      ['cos φ', '', 1],
    ],
    unite: 'W',
    calcul: (v) => v[0] * v[1] * v[2],
  },

  {
    nom: 'Puissance triphasée',
    icone: '⚙️',
    formule: 'P = √3 × U × I × cos φ',
    champs: [
      ['Tension composée U', 'V'],
      ['Courant de ligne I', 'A'],
      ['cos φ', '', 1],
    ],
    unite: 'W',
    calcul: (v) => Math.sqrt(3) * v[0] * v[1] * v[2],
  },

  {
    nom: 'Énergie électrique',
    icone: '💡',
    formule: 'E = P × t',
    champs: [
      ['Puissance P', 'kW'],
      ['Durée t', 'h'],
    ],
    unite: 'kWh',
    calcul: (v) => v[0] * v[1],
  },

  {
    nom: 'Coût de consommation',
    icone: '💶',
    formule: 'C = E × Tarif',
    champs: [
      ['Énergie E', 'kWh'],
      ['Tarif', '€/kWh'],
    ],
    unite: '€',
    calcul: (v) => v[0] * v[1],
  },
];

/* STRUCTURE GENERALE */

function afficherPage(contenu) {
  app.innerHTML = `
    <header>
      <div class="logo"><img src="./logo.svg" alt="" width="240" height="107" style="max-width:100%;height:auto;display:block;margin:auto"></div>
      <h1>ADEL ÉLEC</h1>
      <p>Électrotechnique &amp; Formation</p>
      <div class="version">Version 2.2</div>
    </header>

    <main>
      ${contenu}
    </main>

    <footer>
      <strong>ADEL ÉLEC</strong>
      <p>Application pédagogique et technique</p>
      <p>100 % gratuite • Sans publicité</p>
    </footer>
  `;

  window.scrollTo(0, 0);
}

/* PAGE D'ACCUEIL */

function accueil() {
  afficherPage(`
    <section class="bienvenue">
      <h2>Bienvenue sur ADEL ÉLEC</h2>
      <p>
        Apprendre, calculer, simuler
        et maîtriser l'électrotechnique.
      </p>
      <a href="https://docs.google.com/forms/d/e/1FAIpQLSfAPXgL8WgbUBQCWipIoIyTVuptsKXjx2IS_HkGZmDxBgJRBg/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer" class="btn" style="display:inline-block;margin-top:18px;background:#facc15;color:#0b1220;font-weight:bold;text-decoration:none">📝 Inscription apprenant</a>
      <p style="margin-top:10px;font-size:14px">Inscription facultative via Google Forms (connexion Internet nécessaire).</p>
    </section>

    <h2 class="titre-module">
      Tableau de bord
    </h2>

    <div class="modules">
      ${modules
        .map(
          ([icone, nom], index) => `
        <button class="module" data-id="${index}">
          <span class="icone">${icone}</span>
          <h3>${nom}</h3>
        </button>
      `
        )
        .join('')}
    </div>

    <div id="message"></div>
  `);

  document.querySelectorAll('.module').forEach((bouton) => {
    bouton.onclick = () => {
      const id = Number(bouton.dataset.id);

      if (id === 0) {
        menuCalculs();
      } else if (id === 1) {
        ouvrirAlternatif(afficherPage, accueil);
      } else if (id === 2) {
        ouvrirDimensionnement(afficherPage, accueil);
      } else if (id === 3) {
        ouvrirMachines(afficherPage, accueil);
      } else if (id === 4) {
        ouvrirSimulateurs(afficherPage, accueil);
      } else if (id === 5) {
        ouvrirSchemas(afficherPage, accueil);
      } else if (id === 6) {
        ouvrirAutomatismes(afficherPage, accueil);
      } else if (id === 7) {
        ouvrirEnergies(afficherPage, accueil);
      } else if (id === 8) {
        ouvrirSecurite(afficherPage, accueil);
      } else if (id === 9) {
        ouvrirMaintenance(afficherPage, accueil);
      } else if (id === 10) {
        ouvrirCours(afficherPage, accueil);
      } else if (id === 11) {
        ouvrirQCM(afficherPage, accueil);
      } else {
        document.getElementById('message').textContent = 'Module indisponible.';
      }
    };
  });
}

/* MENU DES CALCULATEURS */

function menuCalculs() {
  afficherPage(`
    <button class="btn" id="retour">
      ← Accueil
    </button>

    <h2>🧮 Calculs électriques</h2>

    <p class="description">
      Sélectionnez le calculateur souhaité.
    </p>

    <div class="modules">

      ${calculs
        .map(
          (c, i) => `
        <button class="module" data-calcul="${i}">
          <span class="icone">${c.icone}</span>
          <h3>${c.nom}</h3>
        </button>
      `
        )
        .join('')}

    </div>
  `);

  document.getElementById('retour').onclick = accueil;

  document.querySelectorAll('[data-calcul]').forEach((b) => {
    b.onclick = () => {
      ouvrirCalculateur(Number(b.dataset.calcul));
    };
  });
}

/* CALCULATEUR UNIVERSEL */

function ouvrirCalculateur(index) {
  const c = calculs[index];

  afficherPage(`
    <button class="btn" id="retour">
      ← Calculateurs
    </button>

    <h2>${c.icone} ${c.nom}</h2>

    <div class="calculateur">

      <div class="formule">
        ${c.formule}
      </div>

      <form id="form-calcul">

        ${c.champs
          .map(
            ([nom, unite, max], i) => `
          <label for="champ${i}">
            ${nom} ${unite ? '(' + unite + ')' : ''}
          </label>

          <input
            id="champ${i}"
            type="number"
            min="0"
            ${max !== undefined ? 'max="' + max + '"' : ''}
            step="any"
            placeholder="Saisir une valeur"
            required
          >
        `
          )
          .join('')}

        <button type="submit" class="btn calculer">
          Calculer
        </button>

      </form>

      <div class="resultat" id="resultat">
        En attente du calcul
      </div>

      <button class="btn" id="reset">
        Réinitialiser
      </button>

      <p class="note">
        Calcul théorique. Les formules alternatives
        supposent un régime sinusoïdal et, en triphasé,
        une charge équilibrée.
      </p>

    </div>
  `);

  document.getElementById('retour').onclick = menuCalculs;

  const form = document.getElementById('form-calcul');
  const resultat = document.getElementById('resultat');

  form.onsubmit = (evenement) => {
    evenement.preventDefault();

    const valeurs = c.champs.map(
      (champ, i) => document.getElementById('champ' + i).valueAsNumber
    );

    const invalides = valeurs.some(
      (v, i) =>
        !Number.isFinite(v) ||
        v < 0 ||
        (c.champs[i][2] !== undefined && v > c.champs[i][2])
    );

    if (invalides) {
      resultat.textContent = 'Erreur : vérifiez les valeurs.';
      return;
    }

    if (c.diviseur !== undefined && valeurs[c.diviseur] === 0) {
      resultat.textContent = 'Erreur : division par zéro.';
      return;
    }

    const valeur = c.calcul(valeurs);

    if (!Number.isFinite(valeur)) {
      resultat.textContent = 'Résultat hors limites.';
      return;
    }

    const affichage = valeur.toLocaleString('fr-FR', {
      maximumSignificantDigits: 10,
    });

    resultat.textContent = affichage + ' ' + c.unite;
  };

  document.getElementById('reset').onclick = () => {
    form.reset();

    resultat.textContent = 'En attente du calcul';
  };
}

/* DEMARRAGE DE L'APPLICATION */

accueil();
