// Reviews data - sourced from Google and Facebook business pages
// To integrate live reviews via API:
// Google: Use Google Business Profile API (requires OAuth 2.0)
//   - Endpoint: https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/reviews
// Facebook: Use Facebook Graph API
//   - Endpoint: https://graph.facebook.com/{page-id}/ratings?access_token={token}

export const reviews = [
  {
    id: 1,
    name: 'Kimberly Munoz',
    avatar: 'K',
    rating: 5,
    date: 'a month ago',
    source: 'google',
    text: "I contacted Camouflage Climate Solutions last Tuesday when my heat pump started making a loud vibration noise during the first cold snap. The technician arrived right at the start of the scheduled window, diagnosed the issue as a failing...",
  },
  {
    id: 2,
    name: 'Jenna McCarty',
    avatar: 'J',
    rating: 5,
    date: '5 days ago',
    source: 'google',
    text: "Hunter and his crew replaced our AC system last week and the whole process was easier than I expected. They showed up when they said they would, explained everything before starting, and cleaned up before they left. It's hard to find...",
  },
  {
    id: 3,
    name: 'Shanel Onyechi',
    avatar: 'S',
    rating: 5,
    date: '3 weeks ago',
    source: 'google',
    text: "Awesome service. I understood exactly what was wrong and how it needed to be fixed. I will continue to use this company for AC maintenance.",
  },
  {
    id: 4,
    name: 'Dexter Parker',
    avatar: 'D',
    rating: 5,
    date: 'a month ago',
    source: 'google',
    text: "I visited with my family and was pleased to find the waiting area clean and quiet. The technician arrived on time and clearly explained the repair process for our heat pump, which had started making a loud vibration noise. He had the...",
  }
];

export const galleryPhotos = [
  {
    id: 1,
    src: "/real_commercial.png",
    alt: "Commercial HVAC Units",
    caption: "Commercial Carrier Systems"
  },
  {
    id: 2,
    src: "/real_residential.png",
    alt: "Residential AC Installation",
    caption: "Expert residential installation"
  },
  {
    id: 3,
    src: "/real_maintenance.png",
    alt: "HVAC Maintenance",
    caption: "Preventive maintenance & repairs"
  },
  {
    id: 4,
    src: "/real_commercial_close.png",
    alt: "HVAC System Close-up",
    caption: "Professional attention to detail"
  },
  {
    id: 5,
    src: "/real_minisplit.png",
    alt: "Mini-Split Installation",
    caption: "Custom solutions for any space"
  },
  {
    id: 6,
    src: "/real_9_rooftop.png",
    alt: "Rooftop Commercial HVAC",
    caption: "Extensive Commercial Rooftop Experience"
  },
  {
    id: 7,
    src: "/real_8_lennox.png",
    alt: "Lennox AC Unit",
    caption: "High-Quality Residential Replacements"
  },
  {
    id: 8,
    src: "/real_7_multiminisplit.png",
    alt: "Multiple Mini-Splits",
    caption: "Multi-Zone Mini-Split Solutions"
  },
  {
    id: 9,
    src: "/real_10_chiller.png",
    alt: "Trane Commercial Chiller",
    caption: "Heavy Commercial Equipment Handling"
  },
  {
    id: 10,
    src: "/real_6_minisplit.png",
    alt: "Guardian Condenser",
    caption: "Energy-Efficient Installations"
  },
  {
    id: 11,
    src: "/real_11_trane_commercial.png",
    alt: "Trane Commercial Unit",
    caption: "Trane Commercial HVAC Systems"
  },
  {
    id: 12,
    src: "/real_12_commercial_compressors.png",
    alt: "Commercial Compressors",
    caption: "Industrial-Grade Compressor Systems"
  }
];
