export function ouvrirCours(afficherPage, accueil) {
  const get = (id) => document.getElementById(id);

  const cle = 'electrotech-pro-cours-v1';

  let progression = [];

  try {
    const sauvegarde = JSON.parse(localStorage.getItem(cle) || '[]');

    progression = Array.isArray(sauvegarde) ? sauvegarde : [];
  } catch (e) {
    progression = [];
  }

  /* =================================
     BIBLIOTHEQUE PEDAGOGIQUE
     ================================= */

  const cours = [
    /* CHAPITRE 01 */

    {
      titre: "Fondamentaux de l'électricité",
      icone: '⚡',
      niveau: 'Débutant',

      objectifs: [
        'Identifier les grandeurs électriques.',
        'Connaître les unités de mesure.',
        'Appliquer la loi d’Ohm.',
      ],

      sections: [
        [
          'La tension électrique',
          'La tension U représente une différence de potentiel électrique. Elle s’exprime en volts (V).',
        ],

        [
          'Le courant électrique',
          'L’intensité I représente un débit de charges électriques. Elle s’exprime en ampères (A).',
        ],

        [
          'La résistance électrique',
          'La résistance R caractérise l’opposition au passage du courant. Elle s’exprime en ohms (Ω).',
        ],

        [
          'La puissance électrique',
          'La puissance représente un transfert d’énergie par unité de temps. Elle s’exprime en watts (W).',
        ],

        [
          'L’énergie électrique',
          'L’énergie correspond à l’intégrale de la puissance dans le temps. Elle peut être exprimée en joules ou en wattheures.',
        ],
      ],

      formules: [
        ['Loi d’Ohm', 'U = R × I'],
        ['Intensité', 'I = U / R'],
        ['Résistance', 'R = U / I'],
        ['Puissance en continu', 'P = U × I'],
        ['Énergie à puissance constante', 'E = P × t'],
        ['Conversion', '1 kWh = 3 600 000 J'],
      ],

      exemple: `
        Une résistance de 12 Ω est alimentée
        sous une tension continue de 24 V.
      `,

      correction: [
        'I = 24 / 12 = 2 A',
        'P = 24 × 2 = 48 W',
        'Pour 2 h : E = 48 × 2 = 96 Wh',
      ],

      essentiel: `
        La tension, le courant et la résistance
        sont liés par la loi d’Ohm pour
        un conducteur ohmique.
      `,
    },

    /* CHAPITRE 02 */

    {
      titre: 'Courant continu',
      icone: '🔋',
      niveau: 'Débutant',

      objectifs: [
        'Identifier les associations de résistances.',
        'Appliquer les lois de Kirchhoff.',
        'Calculer les grandeurs d’un circuit.',
      ],

      sections: [
        [
          'Courant continu',
          'Un courant continu conserve son sens. En régime continu permanent, les grandeurs sont constantes.',
        ],

        [
          'Circuit série',
          'Les composants sont traversés par le même courant. Les tensions s’additionnent.',
        ],

        [
          'Circuit parallèle',
          'Les composants sont soumis à la même tension. Les courants des branches s’additionnent.',
        ],

        [
          'Loi des nœuds',
          'La somme algébrique des courants en un nœud est nulle.',
        ],

        [
          'Loi des mailles',
          'La somme algébrique des tensions d’une maille est nulle dans le modèle de circuit considéré.',
        ],

        [
          'Effet Joule',
          'Une résistance parcourue par un courant dissipe de l’énergie sous forme thermique.',
        ],
      ],

      formules: [
        ['Résistances en série', 'Req = R1 + R2 + ...'],
        ['Résistances en parallèle', '1 / Req = 1 / R1 + 1 / R2 + ...'],
        ['Deux résistances en parallèle', 'Req = R1 × R2 / (R1 + R2)'],
        ['Puissance Joule', 'P = R × I²'],
        ['Puissance résistive', 'P = U² / R'],
      ],

      exemple: `
        Deux résistances de 100 Ω et 200 Ω
        sont montées en série sous 24 V.
      `,

      correction: [
        'Req = 100 + 200 = 300 Ω',
        'I = 24 / 300 = 0,08 A',
        'U1 = 100 × 0,08 = 8 V',
        'U2 = 200 × 0,08 = 16 V',
        'Vérification : U1 + U2 = 24 V',
      ],

      essentiel: `
        En série, le courant est commun.
        En parallèle, la tension est commune.
      `,
    },

    /* CHAPITRE 03 */

    {
      titre: 'Courant alternatif sinusoïdal',
      icone: '〰️',
      niveau: 'Intermédiaire',

      objectifs: [
        'Définir une grandeur sinusoïdale.',
        'Calculer la période et la fréquence.',
        'Distinguer valeur maximale et efficace.',
      ],

      sections: [
        [
          'Grandeur alternative',
          'Une grandeur alternative change périodiquement de signe.',
        ],

        [
          'Sinusoïde',
          'Une tension sinusoïdale est caractérisée par son amplitude, sa fréquence et sa phase initiale.',
        ],

        [
          'Valeur efficace',
          'La valeur efficace d’un courant correspond à la valeur continue produisant le même effet thermique dans une résistance.',
        ],

        [
          'Déphasage',
          'Le déphasage représente l’écart angulaire entre deux grandeurs sinusoïdales de même fréquence.',
        ],

        [
          'Comportement des dipôles',
          'Dans une résistance idéale, tension et courant sont en phase. Dans une inductance idéale, le courant est en retard. Dans un condensateur idéal, il est en avance.',
        ],
      ],

      formules: [
        ['Période', 'T = 1 / f'],
        ['Pulsation', 'ω = 2 × π × f'],
        ['Tension instantanée', 'u(t) = Umax × sin(ωt + φ)'],
        ['Valeur efficace sinusoïdale', 'U = Umax / √2'],
        ['Réactance inductive', 'XL = 2 × π × f × L'],
        ['Réactance capacitive', 'XC = 1 / (2 × π × f × C)'],
      ],

      exemple: `
        Une tension sinusoïdale possède
        une valeur efficace de 230 V
        et une fréquence de 50 Hz.
      `,

      correction: [
        'T = 1 / 50 = 0,02 s = 20 ms',
        'Umax = 230 × √2 ≈ 325,27 V',
        'ω = 2 × π × 50 ≈ 314,16 rad/s',
      ],

      schema: 'sinusoide',

      essentiel: `
        La relation Umax = √2 × U
        est valable pour une sinusoïde pure.
      `,
    },

    /* CHAPITRE 04 */

    {
      titre: 'Monophasé',
      icone: '🔌',
      niveau: 'Intermédiaire',

      objectifs: [
        'Calculer les puissances en monophasé.',
        'Interpréter le facteur de puissance.',
        'Comprendre la puissance réactive.',
      ],

      sections: [
        [
          'Alimentation monophasée',
          'Une alimentation monophasée fournit une tension alternative entre deux conducteurs actifs.',
        ],

        [
          'Puissance active',
          'La puissance active P correspond à la puissance moyenne transférée au récepteur.',
        ],

        [
          'Puissance réactive',
          'La puissance réactive Q caractérise les échanges périodiques d’énergie liés aux champs électriques et magnétiques.',
        ],

        [
          'Puissance apparente',
          'La puissance apparente S est le produit des valeurs efficaces de tension et de courant.',
        ],

        [
          'Facteur de puissance',
          'En régime sinusoïdal, le facteur de puissance est égal à cos φ.',
        ],
      ],

      formules: [
        ['Puissance active', 'P = U × I × cos φ'],
        ['Puissance réactive', 'Q = U × I × sin φ'],
        ['Puissance apparente', 'S = U × I'],
        ['Triangle des puissances', 'S² = P² + Q²'],
        ['Facteur de puissance', 'cos φ = P / S'],
      ],

      exemple: `
        Un récepteur inductif monophasé
        absorbe 10 A sous 230 V,
        avec cos φ = 0,8.
      `,

      correction: [
        'S = 230 × 10 = 2 300 VA',
        'P = 2 300 × 0,8 = 1 840 W',
        'sin φ = 0,6',
        'Q = 2 300 × 0,6 = 1 380 var',
      ],

      schema: 'puissances',

      essentiel: `
        Les relations du triangle des puissances
        supposent ici un régime sinusoïdal.
      `,
    },

    /* CHAPITRE 05 */

    {
      titre: 'Triphasé',
      icone: '⚡',
      niveau: 'Intermédiaire',

      objectifs: [
        'Identifier les tensions simples et composées.',
        'Comprendre les couplages étoile et triangle.',
        'Calculer les puissances triphasées.',
      ],

      sections: [
        [
          'Réseau triphasé',
          'Un système triphasé équilibré comporte trois tensions sinusoïdales de même fréquence et décalées de 120°.',
        ],

        [
          'Tensions simples et composées',
          'La tension simple est mesurée entre phase et neutre. La tension composée est mesurée entre deux phases.',
        ],

        [
          'Couplage étoile',
          'Une extrémité de chaque enroulement est reliée à un point commun.',
        ],

        [
          'Couplage triangle',
          'Les trois enroulements sont associés pour former une boucle fermée.',
        ],

        [
          'Puissances triphasées',
          'Les formules usuelles avec √3 sont applicables au régime triphasé équilibré sinusoïdal.',
        ],
      ],

      formules: [
        ['Tension composée', 'U = √3 × V'],
        ['Étoile', 'Uphase = Uligne / √3'],
        ['Étoile', 'Iligne = Iphase'],
        ['Triangle', 'Uphase = Uligne'],
        ['Triangle équilibré', 'Iligne = √3 × Iphase'],
        ['Puissance active', 'P = √3 × U × I × cos φ'],
        ['Puissance réactive', 'Q = √3 × U × I × sin φ'],
        ['Puissance apparente', 'S = √3 × U × I'],
      ],

      exemple: `
        Un récepteur triphasé équilibré inductif
        absorbe 10 A sous 400 V,
        avec cos φ = 0,8.
      `,

      correction: [
        'P ≈ 5 542,56 W',
        'Q ≈ 4 156,92 var',
        'S ≈ 6 928,20 VA',
        'φ ≈ 36,87°',
      ],

      schema: 'triphase',

      essentiel: `
        Dans les formules triphasées usuelles,
        U est la tension composée
        et I le courant de ligne.
      `,
    },

    /* CHAPITRE 06 */

    {
      titre: 'Électromagnétisme et induction',
      icone: '🧲',
      niveau: 'Avancé',

      objectifs: [
        'Comprendre le champ magnétique.',
        'Définir le flux magnétique.',
        'Expliquer l’induction électromagnétique.',
      ],

      sections: [
        [
          'Champ magnétique',
          'Un courant électrique produit un champ magnétique dans son environnement.',
        ],

        ['Induction magnétique', 'La grandeur B s’exprime en teslas.'],

        [
          'Flux magnétique',
          'Le flux représente l’intégrale du champ magnétique à travers une surface. Il s’exprime en webers.',
        ],

        [
          'Loi de Faraday',
          'Une variation de flux magnétique à travers un circuit induit une force électromotrice.',
        ],

        [
          'Loi de Lenz',
          'Les effets du courant induit s’opposent à la variation de flux qui lui a donné naissance.',
        ],

        [
          'Applications',
          'Transformateurs, alternateurs, moteurs, inductances et capteurs inductifs.',
        ],
      ],

      formules: [
        ['Flux uniforme', 'Φ = B × A × cos θ'],
        ['Induction', 'e = −N × dΦ/dt'],
        ['Champ magnétique', 'B = μ × H'],
        ['Énergie d’une inductance linéaire', 'W = ½ × L × I²'],
      ],

      exemple: `
        Une bobine de 200 spires subit
        une variation uniforme de flux
        de 0,01 Wb en 0,1 s.
      `,

      correction: [
        '|e| = N × |ΔΦ / Δt|',
        '|e| = 200 × 0,01 / 0,1',
        '|e| = 20 V',
      ],

      essentiel: `
        L’induction électrique résulte
        d’une variation du flux magnétique.
      `,
    },

    /* CHAPITRE 07 */

    {
      titre: 'Transformateurs',
      icone: '🔄',
      niveau: 'Intermédiaire',

      objectifs: [
        'Comprendre le principe du transformateur.',
        'Calculer le rapport de transformation.',
        'Déterminer les courants nominaux.',
      ],

      sections: [
        [
          'Constitution',
          'Un transformateur comporte des enroulements couplés magnétiquement.',
        ],

        [
          'Principe',
          'Un flux magnétique variable produit par le primaire induit une tension au secondaire.',
        ],

        [
          'Transformateur idéal',
          'Le modèle idéal néglige les pertes, les flux de fuite et le courant magnétisant.',
        ],

        [
          'Transformateur réel',
          'Les pertes comprennent notamment les pertes cuivre et les pertes fer.',
        ],

        [
          'Rendement',
          'Le rendement est le rapport entre la puissance active utile et la puissance active absorbée.',
        ],
      ],

      formules: [
        ['Rapport idéal', 'm = U2 / U1 = N2 / N1'],
        ['Courants idéaux en charge', 'I2 / I1 = N1 / N2'],
        ['Puissance apparente monophasée', 'S = U × I'],
        ['Rendement', 'η = Putile / Pabsorbée'],
      ],

      exemple: `
        Un transformateur idéal de 500 VA
        possède un primaire de 230 V
        et un secondaire de 24 V.
      `,

      correction: [
        'm = 24 / 230 ≈ 0,10435',
        'I1 = 500 / 230 ≈ 2,17 A',
        'I2 = 500 / 24 ≈ 20,83 A',
      ],

      schema: 'transformateur',

      essentiel: `
        Un transformateur modifie les niveaux
        de tension et de courant alternatifs,
        sans modifier leur fréquence.
      `,
    },

    /* CHAPITRE 08 */

    {
      titre: 'Machines asynchrones',
      icone: '⚙️',
      niveau: 'Intermédiaire',

      objectifs: [
        'Décrire le moteur asynchrone.',
        'Calculer la vitesse de synchronisme.',
        'Déterminer le glissement et le couple.',
      ],

      sections: [
        [
          'Constitution',
          'Le moteur comporte un stator et un rotor. Le rotor peut notamment être à cage.',
        ],

        [
          'Champ tournant',
          'Les courants triphasés du stator produisent un champ magnétique tournant.',
        ],

        [
          'Glissement',
          'En fonctionnement moteur classique, le rotor tourne à une vitesse inférieure à celle du champ tournant.',
        ],

        [
          'Bilan de puissance',
          'La puissance mécanique utile est inférieure à la puissance électrique absorbée en raison des pertes.',
        ],

        [
          'Variation de vitesse',
          'Un variateur de fréquence permet notamment d’agir sur la vitesse du champ tournant.',
        ],
      ],

      formules: [
        ['Synchronisme avec p pôles', 'ns = 120 × f / p'],
        ['Glissement', 'g = (ns − n) / ns'],
        ['Glissement en pourcentage', 'g% = 100 × g'],
        ['Fréquence rotorique en mode moteur', 'fr = g × f'],
        ['Vitesse angulaire', 'ω = 2 × π × n / 60'],
        ['Couple mécanique', 'C = Pm / ω'],
        ['Couple pratique', 'C ≈ 9550 × P(kW) / n(tr/min)'],
      ],

      exemple: `
        Un moteur à quatre pôles fonctionne
        sous 50 Hz à 1 440 tr/min.
        Sa puissance mécanique utile est de 3 kW.
      `,

      correction: [
        'ns = 120 × 50 / 4 = 1 500 tr/min',
        'g = (1500 − 1440) / 1500 = 0,04',
        'Glissement = 4 %',
        'fr = 0,04 × 50 = 2 Hz',
        'C ≈ 9550 × 3 / 1440 = 19,90 N·m',
      ],

      essentiel: `
        Le glissement permet de caractériser
        l’écart entre la vitesse du rotor
        et celle du champ tournant.
      `,
    },

    /* CHAPITRE 09 */

    {
      titre: 'Machines synchrones',
      icone: '🔄',
      niveau: 'Avancé',

      objectifs: [
        'Comprendre le fonctionnement synchrone.',
        'Relier fréquence et vitesse.',
        'Identifier le principe de l’alternateur.',
      ],

      sections: [
        [
          'Principe',
          'En régime synchrone établi, le rotor tourne à la vitesse du champ magnétique tournant.',
        ],

        [
          'Rotor',
          'Le champ rotorique peut être produit par des aimants permanents ou par une excitation électrique.',
        ],

        [
          'Fonctionnement moteur',
          'La machine convertit l’énergie électrique en énergie mécanique.',
        ],

        [
          'Fonctionnement générateur',
          'La machine convertit l’énergie mécanique en énergie électrique.',
        ],

        [
          'Alternateur',
          'La fréquence de la tension générée dépend de la vitesse de rotation et du nombre de pôles.',
        ],
      ],

      formules: [
        ['Vitesse synchrone', 'n = 120 × f / p'],
        ['Fréquence', 'f = p × n / 120'],
        ['Puissance mécanique', 'Pm = C × ω'],
      ],

      exemple: `
        Un alternateur à six pôles tourne
        à 1 000 tr/min.
      `,

      correction: ['f = 6 × 1000 / 120', 'f = 50 Hz'],

      essentiel: `
        En régime synchrone établi,
        la vitesse moyenne du rotor
        correspond à la vitesse du champ tournant.
      `,
    },

    /* CHAPITRE 10 */

    {
      titre: 'Machines à courant continu',
      icone: '🔋',
      niveau: 'Avancé',

      objectifs: [
        'Identifier les parties de la machine.',
        'Calculer la force contre-électromotrice.',
        'Comprendre le couple électromagnétique.',
      ],

      sections: [
        ['Inducteur', 'Il produit le champ magnétique principal.'],

        [
          'Induit',
          'Il contient les conducteurs dans lesquels circulent les courants associés à la conversion électromécanique.',
        ],

        [
          'Collecteur et balais',
          'Dans une machine classique, ils assurent la commutation mécanique.',
        ],

        [
          'Force contre-électromotrice',
          'En fonctionnement moteur, une tension interne induite s’oppose à la tension d’alimentation.',
        ],

        [
          'Couple',
          'Le couple électromagnétique dépend du flux magnétique et du courant d’induit.',
        ],
      ],

      formules: [
        ['Modèle moteur simplifié', 'U = E + Ra × Ia'],
        ['Force contre-électromotrice', 'E = U − Ra × Ia'],
        ['Relation électromécanique', 'E = K × Φ × ω'],
        ['Couple électromagnétique', 'Cem = K × Φ × Ia'],
        ['Puissance électromagnétique', 'Pem = E × Ia'],
      ],

      exemple: `
        Un moteur continu est alimenté
        sous 48 V. Le courant d’induit vaut
        10 A et sa résistance vaut 0,4 Ω.
      `,

      correction: [
        'E = 48 − 0,4 × 10 = 44 V',
        'Pabs = 48 × 10 = 480 W',
        'Pcuivre = 0,4 × 10² = 40 W',
        'Pem = 44 × 10 = 440 W',
      ],

      essentiel: `
        Ce modèle néglige notamment
        la chute de tension aux balais
        et les pertes mécaniques.
      `,
    },

    /* CHAPITRE 11 */

    {
      titre: 'Électronique de puissance',
      icone: '🎛️',
      niveau: 'Avancé',

      objectifs: [
        'Identifier les convertisseurs statiques.',
        'Comprendre la commutation.',
        'Étudier le bilan énergétique.',
      ],

      sections: [
        [
          'Redresseur AC/DC',
          'Convertit une alimentation alternative en une grandeur continue ou redressée.',
        ],

        [
          'Onduleur DC/AC',
          'Convertit une alimentation continue en une alimentation alternative.',
        ],

        [
          'Hacheur DC/DC',
          'Modifie les caractéristiques d’une alimentation continue.',
        ],

        [
          'Convertisseur AC/AC',
          'Modifie les caractéristiques d’une alimentation alternative.',
        ],

        [
          'Composants de puissance',
          'Diodes, thyristors, MOSFET et IGBT sont utilisés selon les architectures.',
        ],

        [
          'PWM',
          'La modulation de largeur d’impulsion permet de commander une valeur moyenne ou une composante fondamentale.',
        ],
      ],

      formules: [
        ['Rapport cyclique', 'α = ton / T'],
        ['Hacheur abaisseur idéal en conduction continue', 'Us = α × Ue'],
        ['Rendement', 'η = Ps / Pe'],
        ['Pertes', 'Pertes = Pe − Ps'],
      ],

      exemple: `
        Un convertisseur abaisseur idéal
        reçoit 48 V avec un rapport
        cyclique de 0,5.
      `,

      correction: ['Us = 0,5 × 48', 'Us = 24 V dans le modèle idéal'],

      schema: 'convertisseurs',

      essentiel: `
        La conversion statique repose notamment
        sur la commande des composants
        semi-conducteurs.
      `,
    },

    /* CHAPITRE 12 */

    {
      titre: 'Installations électriques',
      icone: '🏠',
      niveau: 'Débutant',

      objectifs: [
        'Identifier les fonctions d’une installation.',
        'Distinguer commande et protection.',
        'Comprendre la distribution électrique.',
      ],

      sections: [
        [
          'Distribution',
          'La distribution assure l’acheminement de l’énergie vers les différents récepteurs.',
        ],

        [
          'Tableau électrique',
          'Il regroupe les équipements de distribution, de protection et éventuellement de commande.',
        ],

        [
          'Circuit terminal',
          'Un circuit terminal alimente les matériels d’utilisation concernés.',
        ],

        [
          'Conducteur de protection',
          'Le conducteur PE participe à la protection contre les chocs électriques.',
        ],

        [
          'Dossier technique',
          'Les schémas, caractéristiques, repérages et documents de vérification facilitent l’exploitation.',
        ],
      ],

      formules: [
        ['Puissance résistive', 'P = U × I'],
        ['Énergie', 'E(kWh) = P(kW) × t(h)'],
      ],

      exemple: `
        Un récepteur résistif de 2 000 W
        est alimenté sous 230 V.
      `,

      correction: ['I = 2000 / 230 ≈ 8,70 A', 'Pour 3 h : E = 2 × 3 = 6 kWh'],

      essentiel: `
        Le courant calculé ne suffit pas
        à déterminer la section des conducteurs
        ou les protections d’une installation réelle.
      `,
    },

    /* CHAPITRE 13 */

    {
      titre: 'Dimensionnement électrique',
      icone: '📐',
      niveau: 'Avancé',

      objectifs: [
        'Calculer un courant d’emploi.',
        'Comprendre les chutes de tension.',
        'Identifier les critères de dimensionnement.',
      ],

      sections: [
        [
          'Courant d’emploi',
          'Le courant Ib représente le courant prévu en fonctionnement normal.',
        ],

        [
          'Courant admissible',
          'Le courant Iz dépend notamment du conducteur, de son isolation, du mode de pose et de la température.',
        ],

        [
          'Protection contre les surcharges',
          'Une coordination entre courant d’emploi, protection et canalisation est nécessaire.',
        ],

        [
          'Chute de tension',
          'La résistance et la réactance des conducteurs entraînent une variation de tension.',
        ],

        [
          'Vérifications complémentaires',
          'Court-circuit, contrainte thermique, conditions de coupure et caractéristiques des matériels doivent être étudiés.',
        ],
      ],

      formules: [
        ['Courant monophasé pour puissance utile', 'Ib = Pu / (U × cos φ × η)'],
        ['Courant triphasé équilibré', 'Ib = Pu / (√3 × U × cos φ × η)'],
        ['Résistance d’un conducteur', 'R = ρ × L / S'],
        [
          'Chute monophasée résistive approchée',
          'ΔU ≈ 2 × ρ × L × I × cos φ / S',
        ],
        [
          'Chute triphasée résistive approchée',
          'ΔU ≈ √3 × ρ × L × I × cos φ / S',
        ],
        ['Chute relative', 'ΔU% = 100 × ΔU / U'],
      ],

      exemple: `
        Circuit monophasé résistif de 230 V,
        courant de 16 A, longueur aller de 30 m,
        section de 2,5 mm² et résistivité supposée
        de 0,0225 Ω·mm²/m.
      `,

      correction: [
        'ΔU ≈ 2 × 0,0225 × 30 × 16 / 2,5',
        'ΔU ≈ 8,64 V',
        'ΔU% ≈ 3,76 %',
      ],

      essentiel: `
        Le calcul présenté est un modèle
        simplifié négligeant la réactance.
        Il ne valide pas à lui seul une canalisation.
      `,
    },

    /* CHAPITRE 14 */

    {
      titre: 'Appareillage et protections',
      icone: '🛡️',
      niveau: 'Intermédiaire',

      objectifs: [
        'Identifier les appareils électriques.',
        'Distinguer surcharge et court-circuit.',
        'Comprendre les protections différentielles.',
      ],

      sections: [
        [
          'Disjoncteur',
          'Appareil de coupure automatique contre certaines surintensités selon ses caractéristiques.',
        ],

        [
          'Fusible',
          'Interrompt le courant par fusion d’un élément prévu à cet effet.',
        ],

        [
          'Contacteur',
          'Permet de commander électriquement un circuit de puissance.',
        ],

        [
          'Relais thermique',
          'Participe à la protection contre les surcharges prolongées dans les applications concernées.',
        ],

        [
          'Dispositif différentiel résiduel',
          'Détecte un déséquilibre de la somme des courants dans les conducteurs actifs surveillés.',
        ],

        [
          'Sélectivité',
          'Vise à limiter la coupure à la partie concernée par le défaut selon les caractéristiques de coordination.',
        ],
      ],

      formules: [
        ['Coordination de surcharge usuelle', 'Ib ≤ In ≤ Iz'],
        ['Critère conventionnel complémentaire', 'I2 ≤ 1,45 × Iz'],
        ['Courant différentiel monophasé simplifié', 'IΔ = |IL − IN|'],
        ['Contrainte thermique adiabatique', 'I²t ≤ k²S²'],
      ],

      exemple: `
        Dans un modèle monophasé,
        le courant de phase vaut 10 A
        et celui du neutre vaut 9,96 A.
      `,

      correction: ['IΔ = |10 − 9,96|', 'IΔ = 0,04 A = 40 mA'],

      essentiel: `
        Les caractéristiques de déclenchement
        et les conditions réelles de protection
        dépendent des appareils et de l’installation.
      `,
    },

    /* CHAPITRE 15 */

    {
      titre: 'Automatismes industriels',
      icone: '🤖',
      niveau: 'Intermédiaire',

      objectifs: [
        'Comprendre les fonctions logiques.',
        'Identifier les éléments d’un API.',
        'Comprendre LADDER et GRAFCET.',
      ],

      sections: [
        [
          'Système automatisé',
          'Il comprend une partie commande, une partie opérative et des interfaces.',
        ],

        ['Capteurs', 'Ils fournissent des informations sur l’état du système.'],

        ['Actionneurs', 'Ils réalisent les actions physiques commandées.'],

        [
          'Automate programmable',
          'L’API exécute un programme et traite les informations d’entrée et de sortie.',
        ],

        [
          'LADDER',
          'Langage graphique utilisant notamment des contacts et des bobines logiques.',
        ],

        [
          'GRAFCET',
          'Outil graphique de description du comportement séquentiel.',
        ],

        [
          'Temporisateurs et compteurs',
          'Ils permettent de gérer des durées et des événements.',
        ],
      ],

      formules: [
        ['Fonction ET', 'S = A · B'],
        ['Fonction OU', 'S = A + B'],
        ['Fonction NON', 'S = ¬A'],
        ['Fonction XOR', 'S = A ⊕ B'],
      ],

      exemple: `
        Un système virtuel fonctionne
        lorsque deux conditions A et B
        sont simultanément vraies.
      `,

      correction: [
        'S = A · B',
        'A = 0 ; B = 0 → S = 0',
        'A = 0 ; B = 1 → S = 0',
        'A = 1 ; B = 0 → S = 0',
        'A = 1 ; B = 1 → S = 1',
      ],

      schema: 'automate',

      essentiel: `
        Les fonctions logiques ordinaires
        ne remplacent pas une architecture
        de sécurité industrielle adaptée.
      `,
    },

    /* CHAPITRE 16 */

    {
      titre: 'Énergies renouvelables',
      icone: '☀️',
      niveau: 'Intermédiaire',

      objectifs: [
        'Comprendre la conversion photovoltaïque.',
        'Estimer la production énergétique.',
        'Comprendre le stockage électrique.',
      ],

      sections: [
        [
          'Photovoltaïque',
          'Les cellules photovoltaïques convertissent une partie du rayonnement solaire en énergie électrique.',
        ],

        [
          'Puissance crête',
          'La puissance crête est déterminée dans des conditions de référence définies.',
        ],

        [
          'Onduleur',
          'Il convertit l’énergie électrique continue en énergie alternative.',
        ],

        [
          'Stockage',
          'Les batteries stockent de l’énergie sous forme électrochimique.',
        ],

        [
          'Éolien',
          'Une éolienne convertit une partie de l’énergie cinétique du vent.',
        ],

        [
          'Autoconsommation',
          'Elle correspond à l’utilisation locale de l’énergie produite.',
        ],
      ],

      formules: [
        ['Production photovoltaïque estimée', 'E = Pc × H × PR'],
        ['Énergie nominale batterie', 'E(Wh) = U × C(Ah)'],
        ['Énergie utile simplifiée', 'Eu = E × DoD × η'],
        ['Autonomie théorique', 't = Eu / P'],
        ['Puissance éolienne théorique', 'Pe = ½ × ρ × A × v³ × Cp × η'],
        ['Taux d’autoconsommation', 'Tac = Eac / Eprod × 100'],
      ],

      exemple: `
        Une installation de 4,5 kWc reçoit
        4 heures de soleil équivalentes
        par jour avec un PR de 80 %.
      `,

      correction: [
        'E = 4,5 × 4 × 0,8',
        'E = 14,4 kWh/j',
        'Extrapolation annuelle : 5 256 kWh',
      ],

      essentiel: `
        La production réelle dépend notamment
        de la météo, des ombrages,
        de la température et des équipements.
      `,
    },

    /* CHAPITRE 17 */

    {
      titre: 'Sécurité et habilitations',
      icone: '⚠️',
      niveau: 'Débutant',

      objectifs: [
        'Identifier les dangers électriques.',
        'Comprendre le rôle des habilitations.',
        'Connaître les principes de prévention.',
      ],

      sections: [
        [
          'Électrisation',
          'Passage d’un courant électrique dans le corps humain.',
        ],

        ['Électrocution', 'Électrisation entraînant le décès.'],

        [
          'Arc électrique',
          'Phénomène pouvant entraîner des brûlures graves, des projections et des incendies.',
        ],

        [
          'Prévention',
          'L’objectif prioritaire est de supprimer le danger lorsque cela est possible, puis de maîtriser les risques résiduels.',
        ],

        [
          'Habilitation électrique',
          'Reconnaissance délivrée par l’employeur dans un domaine d’activité défini.',
        ],

        [
          'Consignation',
          'Ensemble d’opérations de mise en sécurité relevant de procédures et de responsabilités définies.',
        ],

        [
          'Référentiels',
          'La NF C 18-510 traite de la prévention du risque électrique lors des opérations concernées.',
        ],
      ],

      formules: [],

      exemple: `
        Un apprenant remarque une enveloppe
        électrique endommagée sur un équipement.
        Quelle attitude générale doit-il adopter ?
      `,

      correction: [
        'Ne pas s’exposer au danger.',
        'Ne pas toucher les parties potentiellement dangereuses.',
        'Signaler immédiatement la situation au responsable.',
        'Respecter les procédures du site.',
      ],

      essentiel: `
        Ce chapitre ne constitue ni une
        habilitation ni une formation
        réglementaire complète.
      `,
    },

    /* CHAPITRE 18 */

    {
      titre: 'Maintenance industrielle',
      icone: '🔧',
      niveau: 'Intermédiaire',

      objectifs: [
        'Distinguer les types de maintenance.',
        'Calculer les indicateurs de performance.',
        'Comprendre la méthodologie de diagnostic.',
      ],

      sections: [
        [
          'Maintenance corrective',
          'Réalisée après détection d’une défaillance.',
        ],

        [
          'Maintenance préventive',
          'Vise à réduire la probabilité de défaillance ou de dégradation.',
        ],

        [
          'Maintenance conditionnelle',
          'Repose sur l’évaluation de l’état du matériel.',
        ],

        [
          'Maintenance prédictive',
          'Exploite les données et tendances pour anticiper certaines défaillances.',
        ],

        [
          'AMDEC',
          'Analyse des modes de défaillance, de leurs effets et de leur criticité.',
        ],

        [
          'Diagnostic',
          'Une démarche de diagnostic distingue les observations, les hypothèses et les causes confirmées.',
        ],
      ],

      formules: [
        ['MTBF estimé', 'MTBF = Tf / N'],
        ['MTTR estimé', 'MTTR = Tr / N'],
        ['Disponibilité simplifiée', 'D = MTBF / (MTBF + MTTR)'],
        ['Criticité pédagogique', 'C = G × F × D'],
      ],

      exemple: `
        Une machine fonctionne 1 000 h.
        Elle subit cinq défaillances réparées,
        avec un temps total de réparation de 20 h.
      `,

      correction: [
        'MTBF = 1000 / 5 = 200 h',
        'MTTR = 20 / 5 = 4 h',
        'Disponibilité ≈ 98,04 %',
      ],

      essentiel: `
        Les indicateurs doivent être interprétés
        selon le périmètre et la période
        retenus pour leur calcul.
      `,
    },

    /* CHAPITRE 19 */

    {
      titre: 'Mesures électriques',
      icone: '🧰',
      niveau: 'Débutant',

      objectifs: [
        'Identifier les appareils de mesure.',
        'Distinguer les grandeurs mesurées.',
        'Comprendre les principes de mesurage.',
      ],

      sections: [
        ['Voltmètre', 'Mesure une différence de potentiel électrique.'],

        ['Ampèremètre', 'Mesure une intensité de courant.'],

        [
          'Ohmmètre',
          'Mesure une résistance dans des conditions compatibles, sur un circuit hors tension.',
        ],

        [
          'Pince ampèremétrique',
          'Mesure le courant à partir du champ magnétique associé aux conducteurs entourés.',
        ],

        [
          'Mégohmmètre',
          'Permet de caractériser une résistance d’isolement selon des conditions d’essai définies.',
        ],

        [
          'Oscilloscope',
          'Permet de visualiser l’évolution temporelle d’un signal.',
        ],

        [
          'Sécurité',
          'Le matériel, les accessoires et les méthodes doivent être adaptés aux risques et aux opérations autorisées.',
        ],
      ],

      formules: [
        ['Fréquence', 'f = 1 / T'],
        ['Déphasage temporel', 'φ = 360 × Δt / T'],
        ['Courant théorique', 'I = U / R'],
      ],

      exemple: `
        Un oscilloscope virtuel affiche
        une sinusoïde de période 20 ms.
        Son décalage temporel par rapport
        à une référence est de 5 ms.
      `,

      correction: [
        'f = 1 / 0,02 = 50 Hz',
        '|φ| = 360 × 5 / 20',
        '|φ| = 90°',
        'Le signe dépend de l’avance ou du retard.',
      ],

      essentiel: `
        Les principes de mesure étudiés ici
        ne constituent pas une procédure
        d’intervention électrique réelle.
      `,
    },

    /* CHAPITRE 20 */

    {
      titre: 'Formulaire général d’électrotechnique',
      icone: '📚',
      niveau: 'Tous niveaux',

      objectifs: [
        'Retrouver rapidement les formules.',
        'Identifier les unités.',
        'Réviser les relations fondamentales.',
      ],

      sections: [
        [
          'Unités électriques',
          'Tension : V ; courant : A ; résistance : Ω ; puissance active : W ; puissance réactive : var ; puissance apparente : VA.',
        ],

        [
          'Unités mécaniques',
          'Couple : N·m ; vitesse angulaire : rad/s ; vitesse de rotation : tr/min.',
        ],

        [
          'Unités énergétiques',
          'Joule (J), wattheure (Wh) et kilowattheure (kWh).',
        ],
      ],

      formules: [
        ['Loi d’Ohm', 'U = R × I'],
        ['Puissance continue', 'P = U × I'],
        ['Effet Joule', 'P = R × I²'],
        ['Énergie', 'E = P × t'],
        ['Fréquence', 'f = 1 / T'],
        ['Pulsation', 'ω = 2 × π × f'],
        ['Sinusoïde efficace', 'U = Umax / √2'],
        ['Réactance inductive', 'XL = 2 × π × f × L'],
        ['Réactance capacitive', 'XC = 1 / (2 × π × f × C)'],
        ['Impédance RLC série', 'Z = √(R² + (XL − XC)²)'],
        ['Résonance RLC idéale', 'f0 = 1 / (2 × π × √(L × C))'],
        ['Puissance active monophasée', 'P = U × I × cos φ'],
        ['Puissance réactive monophasée', 'Q = U × I × sin φ'],
        ['Puissance apparente monophasée', 'S = U × I'],
        ['Puissance active triphasée équilibrée', 'P = √3 × U × I × cos φ'],
        ['Puissance réactive triphasée équilibrée', 'Q = √3 × U × I × sin φ'],
        ['Puissance apparente triphasée équilibrée', 'S = √3 × U × I'],
        ['Triangle des puissances sinusoïdales', 'S² = P² + Q²'],
        ['Facteur de puissance sinusoïdal', 'cos φ = P / S'],
        ['Rendement', 'η = Pu / Pa'],
        ['Résistance d’un conducteur', 'R = ρ × L / S'],
        ['Synchronisme avec p pôles', 'ns = 120 × f / p'],
        ['Glissement', 'g = (ns − n) / ns'],
        ['Vitesse angulaire mécanique', 'ω = 2 × π × n / 60'],
        ['Couple mécanique', 'C = Pm / ω'],
        ['Transformateur idéal', 'U2 / U1 = N2 / N1'],
        ['Énergie nominale batterie', 'E(Wh) = U × C(Ah)'],
        ['Production solaire estimée', 'E = Pc × H × PR'],
        ['MTBF', 'MTBF = Tf / N'],
        ['MTTR', 'MTTR = Tr / N'],
      ],

      exemple: `
        Convertir une énergie de 2,5 kWh
        en joules.
      `,

      correction: [
        '1 kWh = 3 600 000 J',
        'E = 2,5 × 3 600 000',
        'E = 9 000 000 J',
      ],

      essentiel: `
        Toujours vérifier les unités,
        les hypothèses et le domaine
        de validité de chaque formule.
      `,
    },
  ];

  /* =================================
     SAUVEGARDE DE LA PROGRESSION
     ================================= */

  progression = [...new Set(progression)].filter(
    (i) => Number.isInteger(i) && i >= 0 && i < cours.length
  );

  function sauvegarder() {
    try {
      localStorage.setItem(cle, JSON.stringify(progression));

      return true;
    } catch (e) {
      return false;
    }
  }

  function couleurNiveau(niveau) {
    return {
      Débutant: '#4ade80',

      Intermédiaire: '#60a5fa',

      Avancé: '#c084fc',

      'Tous niveaux': '#facc15',
    }[niveau];
  }

  /* =================================
     MENU PRINCIPAL
     ================================= */

  function menu() {
    const taux = Math.round((progression.length / cours.length) * 100);

    afficherPage(`

      <button class="btn" id="retour">
        ← Accueil
      </button>

      <h2>📚 Cours et formations</h2>

      <p class="description">

        Bibliothèque pédagogique
        d’électrotechnique.

      </p>

      <div class="calculateur">

        <h3>Ma progression</h3>

        <div class="resultat">

          ${progression.length} /
          ${cours.length} chapitres terminés

          <br>

          ${taux} %

        </div>

        <div style="
          height:18px;
          background:#304a69;
          border-radius:8px;
          overflow:hidden;
        ">

          <div style="
            width:${taux}%;
            height:100%;
            background:#4ade80;
          "></div>

        </div>

        <label for="recherche">

          Rechercher un cours

        </label>

        <input id="recherche"
          type="text"
          placeholder="Exemple : moteur">

        <label for="niveau">
          Niveau pédagogique
        </label>

        <select id="niveau">

          <option value="tous">
            Tous les niveaux
          </option>

          <option>Débutant</option>

          <option>Intermédiaire</option>

          <option>Avancé</option>

          <option>Tous niveaux</option>

        </select>

        <label for="filtreProgression">

          Avancement

        </label>

        <select id="filtreProgression">

          <option value="tous">
            Tous les chapitres
          </option>

          <option value="encours">
            À étudier
          </option>

          <option value="termines">
            Terminés
          </option>

        </select>

      </div>

      <p id="nombreCours"></p>

      <div class="modules" id="listeCours"></div>

      <button class="btn" id="resetProgression">

        Réinitialiser la progression

      </button>

      <p class="note">

        La progression est sauvegardée
        localement dans le navigateur,
        lorsque le stockage est disponible.

      </p>

    `);

    function normaliser(t) {
      return t
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function actualiser() {
      const recherche = normaliser(get('recherche').value);

      const niveau = get('niveau').value;

      const filtre = get('filtreProgression').value;

      const selection = cours
        .map((c, i) => ({
          c,
          i,
        }))
        .filter(({ c, i }) => {
          const texte = normaliser(
            [
              c.titre,

              c.niveau,

              ...c.objectifs,

              ...c.sections.flat(),

              ...c.formules.flat(),
            ].join(' ')
          );

          const correspond = texte.includes(recherche);

          const niveauOK = niveau === 'tous' || c.niveau === niveau;

          const termine = progression.includes(i);

          const progressionOK =
            filtre === 'tous' ||
            (filtre === 'termines' && termine) ||
            (filtre === 'encours' && !termine);

          return correspond && niveauOK && progressionOK;
        });

      get('nombreCours').textContent = selection.length + ' chapitre(s)';

      get('listeCours').innerHTML = selection
        .map(
          ({ c, i }) => `

          <button class="module"
            data-cours="${i}">

            <span class="icone">
              ${c.icone}
            </span>

            <small>
              Chapitre ${String(i + 1).padStart(2, '0')}
            </small>

            <h3>${c.titre}</h3>

            <p style="
              color:${couleurNiveau(c.niveau)};
              font-size:13px;
            ">

              ${c.niveau}

            </p>

            <p style="
              color:${progression.includes(i) ? '#4ade80' : '#94a3b8'};
              font-size:12px;
            ">

              ${progression.includes(i) ? '✓ Terminé' : 'À étudier'}

            </p>

          </button>

        `
        )
        .join('');

      document.querySelectorAll('[data-cours]').forEach((b) => {
        b.onclick = () => ouvrirChapitre(Number(b.dataset.cours));
      });
    }

    get('retour').onclick = accueil;

    get('recherche').oninput = actualiser;

    get('niveau').onchange = actualiser;

    get('filtreProgression').onchange = actualiser;

    get('resetProgression').onclick = () => {
      if (!confirm('Réinitialiser tous les chapitres terminés ?')) return;

      progression = [];

      const ok = sauvegarder();

      if (!ok) {
        alert('Sauvegarde locale indisponible.');
      }

      menu();
    };

    actualiser();
  }

  /* =================================
     SCHEMAS PEDAGOGIQUES SVG
     ================================= */

  function schema(type) {
    if (type === 'sinusoide') {
      let points = [];

      for (let x = 0; x <= 300; x++) {
        const y = 95 - 65 * Math.sin((x / 300) * 4 * Math.PI);

        points.push(30 + x + ',' + y);
      }

      return `

        <h3>Représentation sinusoïdale</h3>

        <svg viewBox="0 0 360 200"
          width="100%">

          ${[30, 95, 160]
            .map(
              (y) => `

            <line x1="30" y1="${y}"
              x2="330" y2="${y}"
              stroke="#304a69"/>

          `
            )
            .join('')}

          <path d="M30 15 V175
                   M20 95 H345"
            fill="none"
            stroke="#94a3b8"/>

          <polyline
            points="${points.join(' ')}"
            stroke="#60a5fa"
            stroke-width="3"
            fill="none"/>

          <text x="5" y="34"
            fill="white"
            font-size="10">+Umax</text>

          <text x="5" y="164"
            fill="white"
            font-size="10">−Umax</text>

          <path d="M30 180 H180
                   M30 174 V186
                   M180 174 V186"
            fill="none"
            stroke="#facc15"/>

          <text x="105" y="196"
            fill="#facc15"
            text-anchor="middle"
            font-size="12">
            Période T
          </text>

        </svg>

      `;
    }

    if (type === 'puissances') {
      return `

        <h3>Triangle des puissances</h3>

        <svg viewBox="0 0 360 240"
          width="100%">

          <path d="M40 190 H280 V70 Z"
            fill="#192b44"
            stroke="#60a5fa"
            stroke-width="2"/>

          <path d="M40 190 H280"
            stroke="#4ade80"
            stroke-width="4"/>

          <path d="M280 190 V70"
            stroke="#fb923c"
            stroke-width="4"/>

          <path d="M40 190 L280 70"
            stroke="#60a5fa"
            stroke-width="4"/>

          <text x="160" y="215"
            fill="#4ade80"
            text-anchor="middle">
            P (W)
          </text>

          <text x="300" y="130"
            fill="#fb923c">
            Q (var)
          </text>

          <text x="145" y="115"
            fill="#60a5fa">
            S (VA)
          </text>

          <path d="M80 190 A40 40 0 0 0 75.8 172.1"
            fill="none"
            stroke="#facc15"/>

          <text x="90" y="180"
            fill="#facc15">
            φ
          </text>

        </svg>

      `;
    }

    if (type === 'triphase') {
      const couleurs = ['#ef4444', '#facc15', '#60a5fa'];

      return `

        <h3>Diagramme de Fresnel simplifié</h3>

        <svg viewBox="0 0 360 300"
          width="100%">

          <circle cx="180" cy="145"
            r="100"
            fill="none"
            stroke="#304a69"
            stroke-dasharray="4 4"/>

          <path d="M40 145 H320
                   M180 15 V275"
            fill="none"
            stroke="#304a69"/>

          ${[0, -120, 120]
            .map((a, i) => {
              const r = (a * Math.PI) / 180;

              const x = 180 + 100 * Math.cos(r);

              const y = 145 - 100 * Math.sin(r);

              return `

              <line x1="180" y1="145"
                x2="${x}" y2="${y}"
                stroke="${couleurs[i]}"
                stroke-width="4"/>

              <circle cx="${x}" cy="${y}"
                r="4"
                fill="${couleurs[i]}"/>

              <text
                x="${180 + 125 * Math.cos(r)}"
                y="${145 - 125 * Math.sin(r)}"
                fill="${couleurs[i]}"
                font-size="13"
                text-anchor="middle">

                V${i + 1}

              </text>

            `;
            })
            .join('')}

          <circle cx="180" cy="145"
            r="4" fill="white"/>

          <text x="180" y="295"
            fill="#facc15"
            text-anchor="middle"
            font-size="13">

            Déphasage : 120°

          </text>

        </svg>

      `;
    }

    if (type === 'transformateur') {
      return `

        <h3>Principe du transformateur</h3>

        <svg viewBox="0 0 360 220"
          width="100%">

          <rect x="95" y="35"
            width="170" height="140"
            rx="8"
            fill="none"
            stroke="#64748b"
            stroke-width="15"/>

          ${[0, 1, 2, 3, 4, 5]
            .map(
              (i) => `

            <ellipse cx="95"
              cy="${55 + i * 20}"
              rx="24" ry="9"
              fill="none"
              stroke="#fb923c"
              stroke-width="3"/>

          `
            )
            .join('')}

          ${[0, 1, 2, 3]
            .map(
              (i) => `

            <ellipse cx="265"
              cy="${65 + i * 27}"
              rx="24" ry="11"
              fill="none"
              stroke="#60a5fa"
              stroke-width="3"/>

          `
            )
            .join('')}

          <text x="45" y="105"
            fill="#fb923c"
            text-anchor="middle">
            U1
          </text>

          <text x="315" y="105"
            fill="#60a5fa"
            text-anchor="middle">
            U2
          </text>

          <text x="180" y="105"
            fill="#facc15"
            text-anchor="middle"
            font-size="13">
            Flux Φ
          </text>

          <text x="95" y="205"
            fill="white"
            text-anchor="middle">
            Primaire
          </text>

          <text x="265" y="205"
            fill="white"
            text-anchor="middle">
            Secondaire
          </text>

        </svg>

      `;
    }

    if (type === 'convertisseurs') {
      return `

        <h3>Familles de convertisseurs</h3>

        <div style="
          display:grid;
          grid-template-columns:repeat(2,1fr);
          gap:12px;
        ">

          ${[
            ['AC → DC', 'Redresseur'],

            ['DC → AC', 'Onduleur'],

            ['DC → DC', 'Hacheur'],

            ['AC → AC', 'Convertisseur alternatif'],
          ]
            .map(
              ([a, b]) => `

            <div style="
              background:#192b44;
              border:1px solid #304a69;
              border-radius:10px;
              padding:15px;
              text-align:center;
            ">

              <h3 style="color:#facc15">
                ${a}
              </h3>

              <p>${b}</p>

            </div>

          `
            )
            .join('')}

        </div>

      `;
    }

    if (type === 'automate') {
      return `

        <h3>Architecture fonctionnelle</h3>

        <svg viewBox="0 0 360 250"
          width="100%">

          ${[
            [5, 70, 100, 65, 'Capteurs'],

            [130, 45, 100, 115, 'API'],

            [255, 70, 100, 65, 'Actionneurs'],
          ]
            .map(
              ([x, y, w, h, t]) => `

            <rect x="${x}" y="${y}"
              width="${w}" height="${h}"
              rx="7"
              fill="#192b44"
              stroke="#60a5fa"/>

            <text x="${x + w / 2}"
              y="${y + h / 2 + 5}"
              fill="white"
              font-size="12"
              text-anchor="middle">
              ${t}
            </text>

          `
            )
            .join('')}

          <path d="M105 102 H130
                   M123 97 L130 102 L123 107
                   M230 102 H255
                   M248 97 L255 102 L248 107"
            fill="none"
            stroke="#4ade80"
            stroke-width="2"/>

          <path d="M305 135 V210
                   H55 V135"
            fill="none"
            stroke="#facc15"
            stroke-width="2"
            stroke-dasharray="5 4"/>

          <text x="180" y="230"
            text-anchor="middle"
            fill="#facc15"
            font-size="12">

            Retour d’information du procédé

          </text>

        </svg>

      `;
    }

    return '';
  }

  /* =================================
     AFFICHAGE D'UN CHAPITRE
     ================================= */

  function ouvrirChapitre(index) {
    const c = cours[index];

    const termine = progression.includes(index);

    afficherPage(`

      <button class="btn" id="retour">

        ← Bibliothèque des cours

      </button>

      <div class="calculateur">

        <p style="color:#94a3b8">

          CHAPITRE
          ${String(index + 1).padStart(2, '0')}
          / ${cours.length}

        </p>

        <h2>

          ${c.icone} ${c.titre}

        </h2>

        <p style="
          color:${couleurNiveau(c.niveau)}
        ">

          Niveau : ${c.niveau}

        </p>

        <div id="ficheCours">

          <div style="
            background:#192b44;
            padding:16px;
            border-radius:10px;
            border-left:4px solid #60a5fa;
            margin:20px 0;
          ">

            <h3>Objectifs pédagogiques</h3>

            <ul>

              ${c.objectifs
                .map(
                  (t) => `

                <li>${t}</li>

              `
                )
                .join('')}

            </ul>

          </div>

          ${c.sections
            .map(
              ([t, txt], i) => `

            <h3>

              ${i + 1}. ${t}

            </h3>

            <p style="line-height:1.75">

              ${txt}

            </p>

          `
            )
            .join('')}

          ${c.schema ? schema(c.schema) : ''}

          ${
            c.formules.length
              ? `

            <h2>Formules à connaître</h2>

            ${c.formules
              .map(
                ([nom, f]) => `

              <div style="
                background:#192b44;
                padding:14px;
                border-radius:8px;
                margin:12px 0;
                overflow-wrap:anywhere;
              ">

                <small>${nom}</small>

                <p style="
                  color:#facc15;
                  font-size:18px;
                  font-weight:bold;
                  margin:8px 0;
                ">

                  ${f}

                </p>

              </div>

            `
              )
              .join('')}

          `
              : ''
          }

          <h2>Exemple d’application</h2>

          <p>${c.exemple}</p>

          <button class="btn calculer"
            id="afficherCorrection">

            Afficher la correction

          </button>

          <div id="correction"
            style="display:none">

            <div class="resultat">

              ${c.correction
                .map(
                  (t) => `

                <p>${t}</p>

              `
                )
                .join('')}

            </div>

          </div>

          <div style="
            background:#192b44;
            padding:16px;
            border-left:4px solid #facc15;
            border-radius:8px;
            margin:20px 0;
          ">

            <h3>À retenir</h3>

            <p>${c.essentiel}</p>

          </div>

        </div>

        <button class="btn calculer"
          id="terminer">

          ${
            termine
              ? '✓ Terminé — Annuler la validation'
              : '✓ Marquer le chapitre comme terminé'
          }

        </button>

        <div id="messageProgression"></div>

        <button class="btn" id="imprimer">

          Imprimer la fiche de cours

        </button>

        <div style="
          display:flex;
          gap:10px;
          justify-content:space-between;
          margin-top:25px;
        ">

          <button class="btn" id="precedent"
            ${index === 0 ? 'disabled' : ''}>

            ← Précédent

          </button>

          <button class="btn" id="suivant"
            ${index === cours.length - 1 ? 'disabled' : ''}>

            Suivant →

          </button>

        </div>

      </div>

    `);

    get('retour').onclick = menu;

    get('afficherCorrection').onclick = () => {
      const visible = get('correction').style.display === 'block';

      get('correction').style.display = visible ? 'none' : 'block';

      get('afficherCorrection').textContent = visible
        ? 'Afficher la correction'
        : 'Masquer la correction';
    };

    get('terminer').onclick = () => {
      if (progression.includes(index)) {
        progression = progression.filter((i) => i !== index);
      } else {
        progression.push(index);
      }

      const ok = sauvegarder();

      const termine = progression.includes(index);

      get('terminer').textContent = termine
        ? '✓ Terminé — Annuler la validation'
        : '✓ Marquer le chapitre comme terminé';

      get('messageProgression').textContent = ok
        ? 'Progression sauvegardée : ' + progression.length + '/' + cours.length
        : 'Progression temporaire. Stockage local indisponible.';
    };

    get('precedent').onclick = () => {
      if (index > 0) ouvrirChapitre(index - 1);
    };

    get('suivant').onclick = () => {
      if (index < cours.length - 1) {
        ouvrirChapitre(index + 1);
      }
    };

    get('imprimer').onclick = () => imprimer(c, index);
  }

  /* =================================
     IMPRESSION DES FICHES
     ================================= */

  function imprimer(c, index) {
    const fenetre = window.open('', '_blank');

    if (!fenetre) {
      alert('Fenêtre bloquée par le navigateur.');

      return;
    }

    fenetre.document.title = c.titre;

    fenetre.document.body.style.fontFamily = 'Arial, sans-serif';

    fenetre.document.body.style.lineHeight = '1.6';

    fenetre.document.body.style.margin = '30px';

    fenetre.document.body.innerHTML = `

      <h1>ÉLECTROTECH PRO</h1>

      <hr>

      <p>Chapitre ${index + 1} — ${c.niveau}</p>

      <h2>${c.titre}</h2>

      <h3>Objectifs pédagogiques</h3>

      <ul>

        ${c.objectifs
          .map(
            (t) => `

          <li>${t}</li>

        `
          )
          .join('')}

      </ul>

      ${c.sections
        .map(
          ([t, txt], i) => `

        <h3>${i + 1}. ${t}</h3>

        <p>${txt}</p>

      `
        )
        .join('')}

      ${
        c.formules.length
          ? `

        <h2>Formules à connaître</h2>

        ${c.formules
          .map(
            ([n, f]) => `

          <p>

            <strong>${n}</strong>

            <br>

            ${f}

          </p>

        `
          )
          .join('')}

      `
          : ''
      }

      <h2>Exemple d’application</h2>

      <p>${c.exemple}</p>

      <h3>Correction</h3>

      ${c.correction
        .map(
          (t) => `

        <p>${t}</p>

      `
        )
        .join('')}

      <h3>À retenir</h3>

      <p>${c.essentiel}</p>

      <hr>

      <small>

        ÉLECTROTECH PRO — Fiche pédagogique

      </small>

    `;

    fenetre.focus();

    fenetre.print();
  }

  /* DEMARRAGE DU MODULE */

  menu();
}
