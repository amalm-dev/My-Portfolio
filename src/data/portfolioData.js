const baseUrl = import.meta.env.BASE_URL;

export const portfolioData = {
  profile: {
    name: 'Amal Madhu',
    brandMark: 'AMAL',
    title: 'Amal Madhu | Analog & Mixed-Signal IC Design',
    greeting: 'Hello',
    heroHeadline: 'I Am Amal Madhu',
    tagline: 'M.TECH VLSI STUDENT | ANALOG / MIXED-SIGNAL',
    summary:
      'M.Tech VLSI Design student with experience in the analog and mixed-signal flow in SkyWater 130 nm: schematic, PVT and Monte Carlo simulation, hand layout, DRC/LVS and parasitic extraction. Available for a 2–6 month on-site internship in analog/mixed-signal IC design, layout, or verification.',
    location: 'Pathanamthitta, Kerala, India',
    locationShort: 'Kerala, India',
    lookingFor:
      'Available for a 2–6 month on-site internship in analog/mixed-signal IC design, layout, or verification.',
    email: 'amalmadhu.in@gmail.com',
    github: 'https://github.com/amalm-dev',
    githubLabel: 'github.com/amalm-dev',
    linkedin: 'https://www.linkedin.com/in/amalmadhu01',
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
      items: ['Schematic Entry', 'PVT & Monte Carlo', 'Hand Layout', 'DRC/LVS/PEX'],
    },
    {
      label: 'Tools',
      items: [
        'SkyWater 130 nm',
        'Xschem',
        'ngspice',
        'Magic',
        'Netgen',
        'KLayout',
        'Cadence Virtuoso (5T OTA, generic 180 nm)',
        'OpenLane',
      ],
    },
    {
      label: 'Languages',
      items: ['Python', 'C', 'Embedded C', 'Verilog / SystemVerilog', 'Bash'],
    },
  ],
  education: [
    {
      period: '2025 – 2027',
      degree: 'M.Tech. in Electronics Engineering (VLSI Design)',
      institution:
        'Digital University Kerala, School of Electronic Systems and Automation | CGPA: 8.1/10 (through Sem 2)',
      note: 'Coursework: Analog CMOS IC Design, Digital IC Design, Mixed-Signal VLSI, Physical Design, Semiconductor Devices',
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
      period: '',
      title: 'IEEE Memberships',
      detail:
        'IEEE Student Member; IEEE Circuits and Systems Society; Link Representative, IEEE Kerala Section Student Branch (Jan 2026 – present).',
    },
  ],
  projectFilters: ['Recent', 'Analog', 'Digital', 'Embedded', 'Software', 'All'],
  featuredProject: {
    id: 'spiking-neuron-tile',
    category: 'Analog',
    recent: true,
    sortDate: '2026-12',
    repoUrl: '',
    title: 'Variability-Tolerant Analog Spiking-Neuron Tile in SkyWater 130 nm',
    context: 'M.Tech thesis under supervision of Prof. Alex James',
    summary:
      'Designed a 4-neuron analog spiking tile in SkyWater 130 nm to keep first-spike time stable under memristor conductance variation, cutting 3σ first-spike error from 35.9% to 6.8% in Monte Carlo simulation.',
    year: 'Sep – Dec 2026',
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
        text: 'The 36-cell tile was laid out manually in Magic at 1269.6 × 213.1 µm; DRC clean, LVS matched, and antenna clean. Post-layout PEX slowed a single neuron by about 15%; a trim code brought its spike interval back to within 1%. Across the full tile, neuron-to-neuron differences remained (per-neuron trim is future work).',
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
      id: 'openlane-rtl',
      category: 'Digital',
      recent: true,
      sortDate: '2026-12',
      repoUrl: '',
      icon: 'chip',
      title: 'Open-Source RTL-to-GDSII Flow (OpenLane, Sky130)',
      period: 'Sep 2025 – Present',
      description:
        'Performed the reference digital design flow on example circuits to learn synthesis, floorplanning, placement, routing, and timing analysis.',
      tools: ['OpenLane in Docker', 'Yosys', 'OpenROAD', 'OpenSTA'],
      details: [
        {
          label: 'Scope',
          text: 'Executed the containerized OpenLane reference digital ASIC flow on example designs targeting SkyWater 130 nm.',
        },
        {
          label: 'Stages covered',
          text: 'Logic synthesis (Yosys), floorplanning, placement and routing (OpenROAD), and static timing analysis (OpenSTA).',
        },
      ],
    },
    {
      id: '5t-ota-virtuoso',
      category: 'Analog',
      recent: true,
      sortDate: '2026-04',
      repoUrl: '',
      icon: 'circuit',
      title: '5-Transistor OTA in Cadence Virtuoso',
      period: 'Feb – Apr 2026',
      description:
        'Designed a 5-transistor OTA schematic and ran DC, AC, and transient simulations in Cadence Virtuoso using a generic 180 nm PDK.',
      tools: ['Cadence Virtuoso', 'generic 180 nm PDK'],
      details: [
        {
          label: 'Scope',
          text: 'Transistor-level 5-transistor operational transconductance amplifier (5T OTA) schematic captured in Cadence Virtuoso using a generic 180 nm PDK.',
        },
        {
          label: 'Verification',
          text: 'Ran DC operating-point, AC frequency-response, and transient simulations in Virtuoso to validate amplifier behavior.',
        },
      ],
    },
    {
      id: 'analog-cmos-lab',
      category: 'Analog',
      recent: false,
      sortDate: '2026-01',
      repoUrl: '',
      icon: 'wave',
      title: 'Analog CMOS Design Laboratory',
      period: 'Jan 2026',
      description:
        'Designed transistor-level circuits and performed DC, transient and AC analyses, along with circuit layouts using Magic.',
      tools: ['Xschem', 'ngspice', 'Magic', 'Sky130'],
      details: [
        {
          label: 'Scope',
          text: 'Designed transistor-level analog CMOS circuits in Xschem targeting SkyWater 130 nm.',
        },
        {
          label: 'Verification & Layout',
          text: 'Executed DC, AC, and transient simulations in ngspice and drew manual circuit layouts in Magic.',
        },
      ],
    },
    {
      id: 'sih-bluedepth',
      category: 'Software',
      recent: false,
      sortDate: '2025-12',
      repoUrl: '',
      icon: 'vision',
      title: 'Smart India Hackathon, Team BlueDepth: Underwater Image Enhancement',
      period: 'Oct – Dec 2025',
      description:
        'Selected for the semi-finals at Nagarjuna College, Bengaluru; built an underwater image dataset and trained U-Net models to dehaze underwater images.',
      tools: ['Python', 'U-Net based models'],
      details: [
        {
          label: 'Recognition',
          text: 'Selected for the Smart India Hackathon semi-finals at Nagarjuna College, Bengaluru; received a participation certificate and medal.',
        },
        {
          label: 'Implementation',
          text: 'Built an underwater image dataset and trained U-Net based models in Python to dehaze underwater images as a software prototype.',
        },
      ],
    },
    {
      id: 'accident-alert',
      category: 'Embedded',
      recent: false,
      sortDate: '2024-12',
      repoUrl: '',
      icon: 'signal',
      title: 'Accident Detection and Alerting System',
      period: '2023 – 2024',
      description:
        'Designed an accident detection and alerting system using an accelerometer that sent SMS alerts with GPS coordinates.',
      tools: ['Arduino UNO', 'MPU6050', 'Neo-6M GPS', 'GSM800L', 'Embedded C'],
      details: [
        {
          label: 'Hardware & Firmware',
          text: 'Built an Arduino UNO prototype in Embedded C interfacing an MPU6050 accelerometer, Neo-6M GPS receiver, and GSM800L module.',
        },
        {
          label: 'Operation',
          text: 'Detected sudden impact events from accelerometer readings and transmitted SMS alerts containing live GPS coordinates.',
        },
      ],
    },
  ],
  skillGroups: [
    {
      title: 'Analog/Mixed-Signal Design Workflow',
      items: [
        'Schematic entry',
        'DC, AC, and transient analysis',
        'PVT and Monte Carlo analysis',
        'Manual layout',
        'DRC, LVS, and antenna checks',
        'Parasitic extraction',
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
        'Cadence Virtuoso (5T OTA schematic and simulation, generic 180 nm PDK)',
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
        'Verilog',
        'SystemVerilog',
        'Git',
        'LaTeX',
        'Linux',
      ],
    },
    {
      title: 'Embedded Systems',
      items: ['Arduino', 'ESP32'],
    },
  ],
};
