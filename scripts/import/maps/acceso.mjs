// NOTE: historical import map. After the import the mobile copies (heroMobile / stepsMobile /
// researchTabs.lines[].subtitle) were merged into the desktop texts; see docs/content-model.md.
// Readable JSON field names: "Acceso y admisión" page.
export default {
  names: {
    phz4e97: 'hero',
    y6aoqv5: 'hero.intro',
    // five-step process (desktop layout)
    kib5g3f: 'steps.0',
    '8cvx8fx': 'steps.1',
    uyrnkww: 'steps.2',
    scjisio: 'steps.3',
    mzxey58: 'steps.4',
    q2fsspd: 'steps.4', // English page (different block id)
    // the same five steps, mobile layout (box and text are separate columns)
    '0efq3my': 'stepsMobile.0', oirccpp: 'stepsMobile.0',
    pqd6lz0: 'stepsMobile.1', r0kxce9: 'stepsMobile.1',
    k2codx7: 'stepsMobile.2', f4nq6hg: 'stepsMobile.2',
    '5nvoo0u': 'stepsMobile.3', d48w92k: 'stepsMobile.3',
    z241byi: 'stepsMobile.4', '64l6c57': 'stepsMobile.4',
    // detail tabs
    cg12jgf: 'details',
    g4hv7vx: 'details.panels.0',
    lqcj5ab: 'details.panels.0.capacities',
    xdd8xot: 'details.panels.0.priorKnowledge',
    a45r5r0: 'details.panels.1',
    '07ss307': 'details.panels.2',
    ipbycxb: 'details.panels.3',
    '2ravuhy': 'details.panels.4',
  },
};
