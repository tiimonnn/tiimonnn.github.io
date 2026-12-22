// Ingredient fields: a = amount for the base servings, u = unit, us = unit for exactly 1 (optional),
// n = name, s = name for exactly 1 (optional).
window.RECIPES = [
  {
    id: 'schokokuchen',
    title: 'Saftiger Schokokuchen',
    emoji: '🍫',
    color: '#f3d9cf',
    description: 'Dunkler Rührkuchen mit viel Schokolade, innen weich und saftig.',
    time: '60 Min.',
    servings: { n: 12, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 200, u: 'g', n: 'Zartbitterschokolade' },
      { a: 200, u: 'g', n: 'weiche Butter' },
      { a: 200, u: 'g', n: 'Zucker' },
      { a: 4, n: 'Eier', s: 'Ei' },
      { a: 200, u: 'g', n: 'Mehl' },
      { a: 1, u: 'TL', n: 'Backpulver' },
      { a: 1, u: 'Prisen', us: 'Prise', n: 'Salz' },
      { a: 100, u: 'ml', n: 'Milch' }
    ],
    steps: [
      'Ofen auf 180 °C Ober-/Unterhitze vorheizen, Kastenform einfetten.',
      'Schokolade über dem Wasserbad schmelzen und kurz abkühlen lassen.',
      'Butter und Zucker cremig schlagen, Eier einzeln unterrühren.',
      'Mehl, Backpulver und Salz mischen und abwechselnd mit der Milch unterheben.',
      'Geschmolzene Schokolade einrühren, den Teig in die Form füllen.',
      'Etwa 50 Minuten backen, in der Form abkühlen lassen.'
    ]
  },
  {
    id: 'zitronenkuchen',
    title: 'Zitronenkuchen',
    emoji: '🍋',
    color: '#fbf0b8',
    description: 'Frischer Kuchen mit Zitronenguss, leicht und fruchtig.',
    time: '55 Min.',
    servings: { n: 12, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 250, u: 'g', n: 'weiche Butter' },
      { a: 200, u: 'g', n: 'Zucker' },
      { a: 4, n: 'Eier', s: 'Ei' },
      { a: 250, u: 'g', n: 'Mehl' },
      { a: 2, u: 'TL', n: 'Backpulver' },
      { a: 2, n: 'Bio-Zitronen (Saft und Schale)', s: 'Bio-Zitrone (Saft und Schale)' },
      { a: 150, u: 'g', n: 'Puderzucker für den Guss' }
    ],
    steps: [
      'Ofen auf 175 °C Ober-/Unterhitze vorheizen, Form einfetten.',
      'Butter, Zucker und Zitronenschale cremig rühren, Eier einzeln dazugeben.',
      'Mehl und Backpulver mischen und mit etwas Zitronensaft unterheben.',
      'Teig in die Form füllen und etwa 45 Minuten backen.',
      'Puderzucker mit dem restlichen Zitronensaft glatt rühren und den lauwarmen Kuchen damit bestreichen.'
    ]
  },
  {
    id: 'apfelkuchen',
    title: 'Versunkener Apfelkuchen',
    emoji: '🍎',
    color: '#f9d3d6',
    description: 'Klassiker mit Äpfeln, die im weichen Teig versinken. Mit Zimt.',
    time: '65 Min.',
    servings: { n: 12, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 4, n: 'mittelgroße Äpfel', s: 'mittelgroßer Apfel' },
      { a: 200, u: 'g', n: 'weiche Butter' },
      { a: 175, u: 'g', n: 'Zucker' },
      { a: 3, n: 'Eier', s: 'Ei' },
      { a: 250, u: 'g', n: 'Mehl' },
      { a: 2, u: 'TL', n: 'Backpulver' },
      { a: 1, u: 'TL', n: 'Zimt' },
      { a: 2, u: 'EL', n: 'Zitronensaft' }
    ],
    steps: [
      'Ofen auf 180 °C Ober-/Unterhitze vorheizen, Springform einfetten.',
      'Äpfel schälen, in Spalten schneiden und mit Zitronensaft mischen.',
      'Butter und Zucker cremig schlagen, Eier einzeln unterrühren.',
      'Mehl, Backpulver und Zimt unterheben, Teig in die Form streichen.',
      'Apfelspalten dicht in den Teig stecken.',
      'Etwa 50 Minuten backen, bis ein Holzstäbchen sauber bleibt.'
    ]
  },
  {
    id: 'kaesekuchen',
    title: 'Cremiger Käsekuchen',
    emoji: '🧀',
    color: '#fde6c8',
    description: 'Klassischer Käsekuchen mit Mürbeteigboden und luftiger Quarkfüllung.',
    time: '90 Min. plus Abkühlen',
    servings: { n: 14, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 250, u: 'g', n: 'Mehl' },
      { a: 125, u: 'g', n: 'kalte Butter' },
      { a: 100, u: 'g', n: 'Zucker für den Teig' },
      { a: 1, n: 'Eier für den Teig', s: 'Ei für den Teig' },
      { a: 1000, u: 'g', n: 'Magerquark' },
      { a: 200, u: 'g', n: 'Zucker für die Füllung' },
      { a: 3, n: 'Eier für die Füllung', s: 'Ei für die Füllung' },
      { a: 1, u: 'Päckchen', n: 'Vanillepuddingpulver' },
      { a: 1, n: 'Zitronen (Saft)', s: 'Zitrone (Saft)' }
    ],
    steps: [
      'Mehl, Butter, Zucker und Ei für den Teig zu einem Mürbeteig verkneten, 30 Minuten kühlen.',
      'Ofen auf 170 °C Ober-/Unterhitze vorheizen. Teig in eine Springform drücken, Rand hochziehen.',
      'Quark, Zucker für die Füllung, Eier, Puddingpulver und Zitronensaft glatt rühren.',
      'Füllung auf den Boden gießen und etwa 60 Minuten backen.',
      'Im ausgeschalteten Ofen bei einem Spalt geöffneter Tür abkühlen lassen.'
    ]
  },
  {
    id: 'marmorkuchen',
    title: 'Marmorkuchen',
    emoji: '🤎',
    color: '#e9dccd',
    description: 'Heller und dunkler Teig im Wechsel, ein Kuchen für jede Kaffeetafel.',
    time: '60 Min.',
    servings: { n: 14, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 250, u: 'g', n: 'weiche Butter' },
      { a: 200, u: 'g', n: 'Zucker' },
      { a: 1, u: 'Päckchen', n: 'Vanillezucker' },
      { a: 4, n: 'Eier', s: 'Ei' },
      { a: 300, u: 'g', n: 'Mehl' },
      { a: 3, u: 'TL', n: 'Backpulver' },
      { a: 100, u: 'ml', n: 'Milch' },
      { a: 2, u: 'EL', n: 'Kakaopulver' }
    ],
    steps: [
      'Ofen auf 175 °C Ober-/Unterhitze vorheizen, Gugelhupf- oder Kastenform einfetten.',
      'Butter, Zucker und Vanillezucker cremig rühren, Eier einzeln dazugeben.',
      'Mehl, Backpulver und Milch unterrühren.',
      'Ein Drittel des Teigs abnehmen und mit dem Kakao verrühren.',
      'Helle und dunkle Teigportionen abwechselnd einfüllen und mit einer Gabel spiralförmig durchziehen.',
      'Etwa 55 Minuten backen.'
    ]
  },
  {
    id: 'karottenkuchen',
    title: 'Karottenkuchen',
    emoji: '🥕',
    color: '#fbd9b8',
    description: 'Saftiger Rüblikuchen mit Nüssen und Zimt.',
    time: '60 Min.',
    servings: { n: 12, one: 'Stück', many: 'Stücke' },
    ingredients: [
      { a: 300, u: 'g', n: 'Karotten, fein geraspelt' },
      { a: 4, n: 'Eier', s: 'Ei' },
      { a: 200, u: 'g', n: 'brauner Zucker' },
      { a: 200, u: 'ml', n: 'Pflanzenöl' },
      { a: 250, u: 'g', n: 'Mehl' },
      { a: 2, u: 'TL', n: 'Backpulver' },
      { a: 2, u: 'TL', n: 'Zimt' },
      { a: 150, u: 'g', n: 'gemahlene Haselnüsse' }
    ],
    steps: [
      'Ofen auf 175 °C Ober-/Unterhitze vorheizen, Form einfetten.',
      'Eier und Zucker schaumig schlagen, Öl langsam einrühren.',
      'Mehl, Backpulver, Zimt und Nüsse mischen und unterheben.',
      'Geraspelte Karotten unterrühren, Teig in die Form füllen.',
      'Etwa 50 Minuten backen und gut abkühlen lassen.'
    ]
  },
  {
    id: 'bananenbrot',
    title: 'Bananenbrot',
    emoji: '🍌',
    color: '#fff0a8',
    description: 'Perfekt für überreife Bananen. Weich, süß und einfach gemacht.',
    time: '60 Min.',
    servings: { n: 10, one: 'Scheibe', many: 'Scheiben' },
    ingredients: [
      { a: 3, n: 'sehr reife Bananen', s: 'sehr reife Banane' },
      { a: 100, u: 'g', n: 'weiche Butter' },
      { a: 120, u: 'g', n: 'Zucker' },
      { a: 2, n: 'Eier', s: 'Ei' },
      { a: 250, u: 'g', n: 'Mehl' },
      { a: 1, u: 'TL', n: 'Backpulver' },
      { a: 1, u: 'TL', n: 'Natron' },
      { a: 1, u: 'Prisen', us: 'Prise', n: 'Salz' }
    ],
    steps: [
      'Ofen auf 175 °C Ober-/Unterhitze vorheizen, Kastenform einfetten.',
      'Bananen mit der Gabel zerdrücken.',
      'Butter und Zucker cremig rühren, Eier und Bananen unterrühren.',
      'Mehl, Backpulver, Natron und Salz mischen und kurz unterheben.',
      'Teig in die Form füllen und etwa 50 Minuten backen.'
    ]
  }
];
