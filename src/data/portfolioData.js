const baseUrl = import.meta.env.BASE_URL;

export const portfolioData = {
  profile: {
    name: 'Amal Madhu',
    brandMark: 'AMAL',
    title: 'Amal Madhu | Analog & Mixed-Signal IC Design',
    greeting: 'Hello',
    heroHeadline: 'I Am Amal Madhu',
    tagline: 'VLSI DESIGNER · ANALOG / MIXED-SIGNAL · M.TECH STUDENT',
    summary:
      'M.Tech VLSI Design student with experience in the analog and mixed-signal flow in SkyWater 130 nm: schematic, PVT and Monte Carlo simulation, hand layout, DRC/LVS and parasitic extraction. Looking for an on-site internship in analog/mixed-signal design, layout or verification (2 to 6+ months).',
    location: 'Pathanamthitta, Kerala, India',
    locationShort: 'Kerala, India',
    lookingFor: 'On-site analog/mixed-signal internship, 2 to 6+ months',
    email: 'amalmadhu.in@gmail.com',
    github: 'https://github.com/amalm-dev',
    githubLabel: 'github.com/amalm-dev',
    linkedin: 'https://linkedin.com/in/amalmadhu01',
    linkedinLabel: 'linkedin.com/in/amalmadhu01',
    resumeUrl: `${baseUrl}resume.pdf`,
    heroDesktop: `${baseUrl}hero.webp`,
    heroMobile: `${baseUrl}hero-mobile.webp`,
    heroDesktopWidth: 1248,
    heroDesktopHeight: 832,
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  aboutSkillGroups: [
    {
      label: 'Flow',
      items: ['Schematic Entry', 'PVT & Monte Carlo', 'Hand Layout', 'DRC / LVS / PEX'],
    },
    {
      label: 'Tools',
      items: ['Xschem', 'ngspice', 'Magic', 'Netgen', 'KLayout', 'OpenLane'],
    },
    {
      label: 'Languages',
      items: ['Python', 'C', 'Embedded C', 'Verilog', 'Bash'],
    },
  ],
  capabilities: [
    {
      number: '01',
      icon: 'circuit',
      title: 'Analog / mixed-signal design',
      description:
        'Transistor-level schematic capture with DC, AC, transient, PVT and Monte Carlo simulation in SkyWater 130 nm.',
    },
    {
      number: '02',
      icon: 'layers',
      title: 'Layout & verification',
      description:
        'Manual layout in Magic with DRC, LVS (Netgen), antenna checks and parasitic extraction.',
    },
    {
      number: '03',
      icon: 'terminal',
      title: 'Open-source toolchain',
      description:
        'Hands-on flow with Xschem, ngspice, Magic, Netgen, KLayout, SkyWater 130 nm PDK, OpenLane and Yosys.',
    },
  ],
  education: [
    {
      period: '2025 – 2027',
      degree: 'M.Tech. in Electronics Engineering (VLSI Design)',
      institution:
        'Digital University Kerala, School of Electronic Systems and Automation',
      note: 'Subjects: Analog CMOS IC Design, Digital IC Design, Mixed Signal VLSI, Physical Design, and Semiconductor Devices.',
    },
    {
      period: '2020 – 2024',
      degree: 'B.Tech. in Electronics and Communication Engineering',
      institution:
        'College of Engineering and Management, Punnapra (APJ Abdul Kalam Technological University)',
      note: '',
    },
  ],
  memberships: [
    {
      period: 'Jan 2026 – present',
      title: 'Link Representative, IEEE Kerala Section Student Branch',
      detail: 'IEEE Student Member · IEEE Circuits and Systems Society',
    },
    {
      period: 'Certification',
      title: 'The Complete Python Bootcamp',
      detail: 'Udemy',
    },
  ],
  projectFilters: ['All', 'Analog', 'Digital', 'Embedded', 'Software'],
  featuredProject: {
    id: 'spiking-neuron-tile',
    category: 'Analog',
    title: 'Variability-Tolerant Analog Spiking-Neuron Tile in SkyWater 130 nm',
    context: 'M.Tech project under supervision of Prof. Alex James',
    year: '2026',
    tools: ['Xschem', 'ngspice', 'Magic', 'Netgen', 'KLayout', 'Python'],
    details: [
      {
        label: 'Problem',
        text: 'Variations in memristor conductance induce first-spike time variation in a time-coded spiking neural network. The goal is to make the neuron’s first-spike time tolerant to that variation.',
      },
      {
        label: 'Design',
        text: 'Transistor-level 4-neuron tile consisting of eight blocks: bias, OTA, current conveyor, comparator, spike generator, resistor-ladder threshold, replica bank, and LIF neuron.',
      },
      {
        label: 'Idea',
        text: 'The threshold is set from a replica read at the same bias as the array, so common conductance drift cancels in the firing time (t = 16 C G_rep / (G_ladder G_col)). A one-time 4-bit trim corrects random per-neuron offset.',
      },
      {
        label: 'Results (simulation)',
        text: 'Spike interval within −1.8 / +1.7% over process, voltage and temperature. In Monte Carlo (30 dies, 120 neurons), 3σ first-spike error was 35.9% fixed threshold, 41.9% replica only, and 6.8% replica plus trim. With all conductances scaled ×0.8, mean error fell from +26.5% to +2.4%.',
      },
      {
        label: 'Layout and verification',
        text: 'The 36-cell tile was laid out manually in Magic at 1269.6 × 213.1 µm; DRC clean, LVS matched, and antenna clean. Extraction slowed a single neuron by about 15%; a trim code brought its spike interval back to within 1%. Across the full tile, neuron-to-neuron differences remained (per-neuron trim is future work).',
      },
      {
        label: 'Cost and limits',
        text: 'Power increases by 231% and area per neuron increases 2.7×. Memristors are modelled as resistors, and the design has not been fabricated. Captured in a 31-page report and 30-slide presentation.',
      },
    ],
    resultsTable: {
      columnTitle: '3σ first-spike error',
      rows: [
        { scheme: 'Fixed threshold', value: '35.9 %' },
        { scheme: 'Replica only', value: '41.9 %' },
        { scheme: 'Replica + trim', value: '6.8 %', highlight: true },
      ],
    },
  },
  otherProjects: [
    {
      id: 'sih-bluedepth',
      category: 'Software',
      icon: 'vision',
      title: 'Smart India Hackathon, Team BlueDepth: Underwater Image Enhancement',
      period: 'Dec 2025',
      description:
        'Nominated for the semi-finals at Nagarjuna College, Bengaluru; participation certificate and medal. Created an image database and trained models to dehaze underwater images. Software prototype, not completed.',
      tools: ['Python', 'U-Net based models'],
    },
    {
      id: 'openlane-rtl',
      category: 'Digital',
      icon: 'chip',
      title: 'Open-Source RTL-to-GDSII Flow (OpenLane, Sky130)',
      period: 'Coursework',
      description:
        'Performed the reference digital design flow on example circuits to learn synthesis, floorplanning, placement, routing, and timing analysis.',
      tools: ['OpenLane in Docker', 'Yosys', 'OpenROAD', 'OpenSTA'],
    },
    {
      id: 'analog-cmos-lab',
      category: 'Analog',
      icon: 'wave',
      title: 'Analog CMOS Design Laboratory',
      period: 'Coursework',
      description:
        'Designed transistor-level circuits and performed DC, transient and AC analyses, along with circuit layouts using Magic.',
      tools: ['Xschem', 'ngspice', 'Magic', 'Sky130'],
    },
    {
      id: 'accident-alert',
      category: 'Embedded',
      icon: 'signal',
      title: 'Accident Detection and Alerting System',
      period: 'B.Tech',
      description:
        'Designed an accident detection and alerting system using an accelerometer that sent SMS alerts with GPS coordinates.',
      tools: ['Arduino UNO', 'MPU6050', 'Neo-6M GPS', 'GSM800L', 'Embedded C'],
    },
  ],
  skillGroups: [
    {
      title: 'Analog / Mixed-Signal Design Workflow',
      items: [
        'Schematic entry',
        'DC, AC, and transient analysis',
        'PVT and Monte Carlo analysis',
        'Manual layout',
        'DRC, LVS, and antenna rules check',
        'Parasitics extraction',
      ],
    },
    {
      title: 'Software & PDK Tools',
      items: [
        'Xschem',
        'ngspice',
        'Magic',
        'Netgen',
        'KLayout',
        'SkyWater 130 nm PDK',
        'OpenLane',
        'Yosys',
      ],
    },
    {
      title: 'Programming Languages & Tools',
      items: [
        'Python',
        'C',
        'Embedded C',
        'Bash',
        'Verilog (basic)',
        'Git',
        'LaTeX',
        'Linux (Rocky & Ubuntu)',
      ],
    },
    {
      title: 'Embedded Systems',
      items: ['Arduino', 'ESP32'],
    },
  ],
};
