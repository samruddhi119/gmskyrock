export const siteConfig = {
  company: {
    name: 'GM SkyRock LLP',
    shortName: 'GM SkyRock',
    category: 'HVAC Contractor',
    director: 'Mr. Mauli Gunware',
    tagline: 'Your Trusted HVAC Contracting Partner',
    // Drop your cropped business card logo into public/assets/logo.png and set logoImage: '/assets/logo.png'
    logoImage: null,
    phones: [
      {
        label: 'Primary / WhatsApp',
        raw: '9503252594',
        display: '+91 95032 52594',
        href: 'tel:+919503252594',
      },
      {
        label: 'Alternate Phone',
        raw: '7378972509',
        display: '+91 73789 72509',
        href: 'tel:+917378972509',
      },
    ],
    whatsapp: {
      number: '919503252594',
      display: '+91 95032 52594',
      defaultMessage:
        'Hello, I am interested in your HVAC services. I would like to discuss my requirements.',
    },
    email: 'gmskyrock1@gmail.com',
    website: 'www.gmskyrockllp.com',
    websiteUrl: 'https://www.gmskyrockllp.com',
    address: {
      line1: 'Office No. 101, Anand Residency, Near Ashish Garden,',
      line2: 'DP Road, Kothrud, Pune - 411038,',
      line3: 'Maharashtra, India.',
      full: 'Office No. 101, Anand Residency, Near Ashish Garden, DP Road, Kothrud, Pune - 411038, Maharashtra, India.',
      short: 'Kothrud, Pune, Maharashtra',
      mapsEmbedUrl:
        'https://maps.google.com/maps?q=Anand+Residency,+DP+Road,+Kothrud,+Pune+411038&t=&z=15&ie=UTF8&iwloc=&output=embed',
      mapsLink:
        'https://www.google.com/maps/search/?api=1&query=Office+No.+101+Anand+Residency+Near+Ashish+Garden+DP+Road+Kothrud+Pune+411038',
    },
    operatingRegions: ['Maharashtra', 'Goa', 'Andhra Pradesh'],
    businessHours: 'Mon – Sat: 9:00 AM – 7:00 PM (Update with exact office hours)',
    socialLinks: [
      { name: 'LinkedIn', href: '#contact', placeholder: true },
      { name: 'Facebook', href: '#contact', placeholder: true },
      { name: 'Instagram', href: '#contact', placeholder: true },
    ],
    // Set your Formspree / Web3Forms / backend API endpoint here when ready
    enquiryEndpoint: '',
  },

  hero: {
    eyebrow: 'Your Trusted HVAC Contracting Partner',
    heading: 'Complete HVAC, Ducting & Insulation Solutions',
    subheading:
      'GM SkyRock LLP delivers professional HVAC contracting, pipeline fabrication, ducting fabrication, and thermal insulation solutions for commercial and industrial projects.',
    image: '/images/service-pipeline.jpg',
    trustIndicators: [
      'Commercial & Industrial HVAC Contracting',
      'Precision Ducting & Pipeline Fabrication',
      'Certified-Grade Thermal & Acoustic Insulation',
    ],
  },

  about: {
    heading: 'Your Trusted HVAC Solutions Partner',
    description:
      'We provide professional HVAC contracting, pipeline fabrication, ducting fabrication, industrial painting, kitchen exhaust systems, and thermal insulation solutions engineered for energy-efficient, safe, and durable commercial and industrial environments.',
    image: '/images/about-team.jpg',
    pillars: [
      {
        title: 'Company Introduction',
        text: 'Led by Mr. Mauli Gunware and headquartered in Kothrud, Pune, GM SkyRock LLP serves industrial, commercial, and hospitality projects across Maharashtra, Goa, and Andhra Pradesh.',
      },
      {
        title: 'Our Experience & Milestones',
        text: '[Editable Placeholder] Add your exact founding year, completed project count, and industrial sector milestones here once finalized.',
        isPlaceholder: true,
      },
      {
        title: 'Commitment to Quality',
        text: 'Every duct joint, welded pipeline, epoxy coating, and insulation layer is executed to strict engineering tolerances for long-term thermal efficiency and operational safety.',
      },
      {
        title: 'Customer-Focused & Technical Expertise',
        text: 'From site measurement and fabrication to material supply and final commissioning support, our technical crew coordinates seamlessly with project consultants and MEP teams.',
      },
    ],
    editableStats: [
      { label: 'Operating States', value: 'MH • GA • AP', isActual: true },
      { label: 'Core Services', value: '9 Specialized Verticals', isActual: true },
      { label: 'Years in Industry', value: '[Add Years]', isActual: false },
      { label: 'Projects Delivered', value: '[Add Count]', isActual: false },
    ],
  },

  services: [
    {
      id: 'pipeline-fabrication',
      title: 'Pipeline Fabrication',
      shortTitle: 'Pipeline Fabrication',
      category: 'Mechanical & Piping',
      iconName: 'Wrench',
      image: '/images/service-pipeline.jpg',
      shortDescription:
        'Custom MS, GI, and SS chilled-water, condenser, and industrial utility pipeline fabrication, welding, pressure testing, and structural supports.',
      fullDescription:
        'We fabricate, erect, and pressure-test commercial and industrial HVAC and utility piping networks with precision alignment, flanged assemblies, and heavy-duty pipe supports.',
      highlights: [
        'Chilled water & condenser water header fabrication',
        'MS / GI / SS welding, flanging & valve station assembly',
        'Hydrostatic pressure testing & structural rack erection',
      ],
    },
    {
      id: 'hot-cold-insulation',
      title: 'Hot & Cold Insulation',
      shortTitle: 'Hot & Cold Insulation',
      category: 'Thermal Insulation',
      iconName: 'ThermometerSnowflake',
      image: '/images/service-insulation.jpg',
      shortDescription:
        'Complete hot and cold thermal insulation for chilled-water lines, boilers, steam headers, vessels, and industrial equipment with metal cladding.',
      fullDescription:
        'Engineered thermal insulation systems that minimize heat gain or loss, prevent surface condensation, protect personnel, and improve plant energy efficiency.',
      highlights: [
        'Chilled water line & chiller vessel cold insulation',
        'Hot water, steam & process line thermal jacketing',
        'Aluminum & GI sheet cladding for weather and mechanical protection',
      ],
    },
    {
      id: 'armaflex-insulation',
      title: 'Armaflex Insulation',
      shortTitle: 'Armaflex Insulation',
      category: 'Thermal Insulation',
      iconName: 'Layers',
      image: '/images/service-insulation.jpg',
      shortDescription:
        'Closed-cell elastomeric Armaflex insulation application for HVAC ducts, refrigerant piping, and chilled-water lines to prevent condensation.',
      fullDescription:
        'Precision installation of closed-cell Armaflex sheets and tubes with vapor-sealed joints, eliminating moisture ingress, thermal bridging, and corrosion under insulation.',
      highlights: [
        'Closed-cell vapor barrier protection for chilled lines',
        'Duct acoustic & thermal lining with neat adhesive sealing',
        'Ideal for VRV/VRF refrigerant pipes, AHUs & cold rooms',
      ],
    },
    {
      id: 'hvac-ducting-fabrication',
      title: 'HVAC Ducting Fabrication',
      shortTitle: 'HVAC Ducting Fabrication',
      category: 'Air Distribution',
      iconName: 'Wind',
      image: '/images/service-ducting.jpg',
      shortDescription:
        'Custom GI and aluminum rectangular, spiral, and round HVAC air duct fabrication, flange jointing, and site installation for commercial facilities.',
      fullDescription:
        'End-to-end fabrication and installation of leak-tested air distribution ductwork, plenums, volume control dampers, diffusers, and thermal/acoustic duct insulation.',
      highlights: [
        'GI, aluminum & pre-insulated rectangular and spiral ducts',
        'Factory-fabricated TDF / slip-on flange connections',
        'Clean ceiling suspension, balancing dampers & air grilles',
      ],
    },
    {
      id: 'industrial-painting-jobs',
      title: 'Industrial and Commercial Painting Jobs',
      shortTitle: 'All Painting Jobs',
      category: 'Protective Coatings',
      iconName: 'Paintbrush',
      image: '/images/service-pipeline.jpg',
      shortDescription:
        'Anti-corrosive epoxy, primer, enamel, and safety color-coded painting for HVAC pipelines, chillers, structural steel, and plant rooms.',
      fullDescription:
        'Surface preparation and industrial coating execution to protect mechanical assets, structural supports, ducts, and pipelines against rust, humidity, and chemical exposure.',
      highlights: [
        'Anti-corrosive red oxide, zinc & epoxy coating systems',
        'IS standard color-coded utility & chilled pipeline identification',
        'Commercial plant room, equipment skid & steel frame finishing',
      ],
    },
    {
      id: 'kitchen-exhaust-duct-systems',
      title: 'Kitchen Exhaust Duct Systems',
      shortTitle: 'Kitchen Exhaust Duct',
      category: 'Commercial Ventilation',
      iconName: 'Flame',
      image: '/images/service-kitchen-exhaust.jpg',
      shortDescription:
        'Heavy-gauge MS and stainless steel welded grease-tight kitchen exhaust hoods, ducting, scrubbers, and fresh-air make-up systems.',
      fullDescription:
        'Designed for hotels, restaurants, industrial canteens, and cloud kitchens—fabricated with liquid-tight welded seams, cleanout access doors, and fire-safe routing.',
      highlights: [
        'Heavy-gauge SS & MS welded grease-tight exhaust ducts',
        'Commercial kitchen canopy hoods & baffle filter assemblies',
        'Accessible cleanout hatches, drip trays & exhaust blower integration',
      ],
    },
    {
      id: 'nitrile-rubber-insulation',
      title: 'Nitrile Rubber Insulation Materials',
      shortTitle: 'Nitrile Rubber Materials',
      category: 'Material Supply & Install',
      iconName: 'PackageCheck',
      image: '/images/service-insulation.jpg',
      shortDescription:
        'Supply and application of high-density flexible closed-cell Nitrile Rubber sheets and pipe tubes with foil-faced and self-adhesive options.',
      fullDescription:
        'We supply and install Class-O fire-rated Nitrile Rubber thermal and acoustic insulation materials tailored to HVAC ducting, chilled water piping, and industrial refrigeration.',
      highlights: [
        'Available in rolls, sheets & pre-slit pipe insulation tubes',
        'Plain, aluminum-foil-faced & self-adhesive backed variants',
        'Low thermal conductivity & high moisture vapor resistance',
      ],
    },
    {
      id: 'glasswool-insulation',
      title: 'Glasswool Insulation Materials',
      shortTitle: 'Glasswool Materials',
      category: 'Material Supply & Install',
      iconName: 'ShieldCheck',
      image: '/images/service-insulation.jpg',
      shortDescription:
        'Supply and installation of resin-bonded Glasswool slabs and blankets (with or without aluminum foil facing) for thermal and acoustic control.',
      fullDescription:
        'Non-combustible, lightweight Glasswool insulation products for under-deck roof insulation, HVAC duct wrapping, acoustic partition walls, and industrial equipment.',
      highlights: [
        'Multiple densities & thicknesses with FSK/aluminum foil facing',
        'High sound absorption for acoustic duct lining & plant rooms',
        'Fire-safe thermal barrier for industrial sheds & commercial ceilings',
      ],
    },
    {
      id: 'thermal-acoustic-insulation',
      title: 'Other Thermal and Acoustic Insulation Materials',
      shortTitle: 'Thermal & Acoustic Materials',
      category: 'Material Supply & Install',
      iconName: 'Volume2',
      image: '/images/service-insulation.jpg',
      shortDescription:
        'Specialized rockwool, XLPE foam, puff/PUF pipe sections, acoustic liners, and aluminum cladding accessories for industrial and HVAC specs.',
      fullDescription:
        'Complete sourcing and site application of specialized thermal and sound-attenuation insulation materials matched to consultant BOQs and industrial operating temperatures.',
      highlights: [
        'Rockwool slabs & pipe sections for high-temperature systems',
        'XLPE closed-cell foam & PUF thermal pipe supports',
        'Acoustic foam, vapor barriers, tapes, pins & cladding sheets',
      ],
    },
  ],

  whyChooseUs: [
    {
      title: 'Skilled Technical Team',
      description:
        'Experienced fabricators, welders, duct installers, and insulation applicators trained for industrial and commercial site standards.',
      iconName: 'Users',
    },
    {
      title: 'Quality Workmanship',
      description:
        'Clean welds, airtight duct flanges, uniform adhesive sealing, and crisp aluminum cladding built for long service life.',
      iconName: 'Award',
    },
    {
      title: 'Reliable Service',
      description:
        'Disciplined project scheduling and multi-state execution capability across Maharashtra, Goa, and Andhra Pradesh.',
      iconName: 'Clock',
    },
    {
      title: 'Customized HVAC Solutions',
      description:
        'Fabrication and insulation tailored to exact site drawings, plant layouts, and consultant BOQ specifications.',
      iconName: 'Sliders',
    },
    {
      title: 'Energy-Efficient Systems',
      description:
        'Leak-minimized ductwork and low-conductivity thermal insulation that reduce chiller load and operating energy costs.',
      iconName: 'Zap',
    },
    {
      title: 'Customer Satisfaction',
      description:
        'Transparent communication, direct contractor accountability under Mr. Mauli Gunware, and responsive post-handover support.',
      iconName: 'ThumbsUp',
    },
  ],

  // Editable project placeholders — replace titles, locations, specs, and images with your actual completed site work
  projects: [
    {
      id: 'proj-1',
      title: 'Chilled Water Pipeline & Header Fabrication [Sample Placeholder]',
      category: 'Pipeline Fabrication',
      sector: 'Industrial Projects',
      location: 'Pune Industrial Belt, Maharashtra (Editable)',
      image: '/images/service-pipeline.jpg',
      description:
        'Sample project slot for commercial/industrial chilled-water MS pipeline fabrication, valve manifolds, and structural support racks.',
      scope: ['MS Pipeline Fabrication', 'Hydro Testing', 'Epoxy Painting'],
      isPlaceholder: true,
    },
    {
      id: 'proj-2',
      title: 'Commercial Facility GI Ducting Network [Sample Placeholder]',
      category: 'Ducting Projects',
      sector: 'Commercial Projects',
      location: 'Commercial Complex, Maharashtra (Editable)',
      image: '/images/service-ducting.jpg',
      description:
        'Sample project slot for fabricated galvanized steel supply and return ductwork with acoustic lining and airflow balancing.',
      scope: ['HVAC Ducting Fabrication', 'Glasswool Lining', 'Air Balancing'],
      isPlaceholder: true,
    },
    {
      id: 'proj-3',
      title: 'Cold Insulation & Aluminum Cladding [Sample Placeholder]',
      category: 'Thermal Insulation',
      sector: 'Industrial Projects',
      location: 'Process Plant, Goa (Editable)',
      image: '/images/service-insulation.jpg',
      description:
        'Sample project slot for Armaflex / Nitrile Rubber cold pipe insulation finished with weatherproof aluminum cladding.',
      scope: ['Armaflex Insulation', 'Hot & Cold Insulation', 'Aluminum Cladding'],
      isPlaceholder: true,
    },
    {
      id: 'proj-4',
      title: 'Hotel Kitchen Exhaust & Fresh Air System [Sample Placeholder]',
      category: 'Commercial Projects',
      sector: 'Commercial Projects',
      location: 'Hospitality Project, Pune (Editable)',
      image: '/images/service-kitchen-exhaust.jpg',
      description:
        'Sample project slot for welded heavy-gauge kitchen exhaust ducting, SS canopy hood installation, and make-up air routing.',
      scope: ['Kitchen Exhaust Duct', 'Welded MS/SS Ducting', 'Ventilation'],
      isPlaceholder: true,
    },
    {
      id: 'proj-5',
      title: 'Plant Room Epoxy Coating & Color Coding [Sample Placeholder]',
      category: 'Industrial Projects',
      sector: 'Industrial Projects',
      location: 'Manufacturing Facility, Andhra Pradesh (Editable)',
      image: '/images/service-pipeline.jpg',
      description:
        'Sample project slot for anti-corrosive primer, industrial epoxy coating, and color-coded pipeline identification across chiller bays.',
      scope: ['Industrial Painting Jobs', 'Surface Prep', 'Safety Color Coding'],
      isPlaceholder: true,
    },
    {
      id: 'proj-6',
      title: 'Nitrile Rubber & Glasswool Thermal Package [Sample Placeholder]',
      category: 'Thermal Insulation',
      sector: 'Commercial Projects',
      location: 'Corporate IT Park, Pune (Editable)',
      image: '/images/service-insulation.jpg',
      description:
        'Sample project slot for bulk supply and installation of Class-O Nitrile Rubber and foil-faced Glasswool duct and roof insulation.',
      scope: ['Nitrile Rubber Supply', 'Glasswool Insulation', 'Acoustic Control'],
      isPlaceholder: true,
    },
  ],

  workProcess: [
    {
      step: '01',
      title: 'Consultation',
      description:
        "Understand the client's HVAC, ducting, pipeline, painting, or insulation BOQ requirements, project timeline, and site location.",
      iconName: 'MessageSquare',
    },
    {
      step: '02',
      title: 'Site Inspection',
      description:
        'Evaluate site conditions, take accurate field measurements, verify duct/pipe routing clearances, and finalize material specs.',
      iconName: 'ClipboardCheck',
    },
    {
      step: '03',
      title: 'Fabrication & Execution',
      description:
        'Execute precision off-site/on-site duct and pipe fabrication, industrial painting, and sealed thermal insulation installation.',
      iconName: 'Hammer',
    },
    {
      step: '04',
      title: 'Testing & Support',
      description:
        'Inspect welds, pressure integrity, insulation vapor sealing, and airflow performance, followed by dependable ongoing support.',
      iconName: 'CheckCircle2',
    },
  ],

  // Clearly marked sample testimonial placeholders — replace with verified client feedback
  testimonials: [
    {
      id: 't1',
      name: '[Sample Client Name — MEP Lead]',
      company: '[Editable Commercial Project]',
      projectType: 'HVAC Ducting & Armaflex Insulation',
      rating: 5,
      quote:
        'Sample review placeholder: Replace this card with verified feedback from your commercial ducting and thermal insulation clients.',
      isSample: true,
    },
    {
      id: 't2',
      name: '[Sample Client Name — Plant Engineer]',
      company: '[Editable Industrial Facility]',
      projectType: 'Pipeline Fabrication & Hot/Cold Insulation',
      rating: 5,
      quote:
        'Sample review placeholder: Use this slot to showcase genuine client testimonials on pipeline fabrication quality and on-time site execution.',
      isSample: true,
    },
    {
      id: 't3',
      name: '[Sample Client Name — Hospitality Director]',
      company: '[Editable Hotel / Kitchen Project]',
      projectType: 'Kitchen Exhaust Duct & Painting Jobs',
      rating: 5,
      quote:
        'Sample review placeholder: Add verified customer reviews from hotels, commercial kitchens, or industrial plants across MH, Goa, and AP.',
      isSample: true,
    },
  ],
};
