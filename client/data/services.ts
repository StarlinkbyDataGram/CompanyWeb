export type Service = {
  id: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  highlights?: string[];
  image?: string;
};

export const services: Service[] = [
  {
    id: "sales-installation",
    slug: "sales-installation",
    title: "Sales, Delivery, and Professional Installation",
    short:
      "Buy Starlink hardware, schedule delivery, and book a surveyed install — equipment prices stay separate from labour.",
    description:
      "We sell Starlink equipment and deliver it to your location. Our team then installs and configures the system after a site survey so mounts, cable routes, and activation match your roof and estate rules. Equipment listed on our product pages is equipment-only; installation labour is quoted separately. We offer Starlink activation support even where some addresses only show Priority plans.",
    highlights: [
      "Starlink hardware sales",
      "Delivery & on-site installation",
      "Activation and configuration",
    ],
    image: "/images/sales.jpeg",
  },
  {
    id: "whole-premises",
    slug: "whole-premises",
    title: "Whole-Building WiFi Design & Installation",
    short:
      "Mesh and access-point design so Starlink (or fibre) actually reaches every room, not only the hallway by the router.",
    description:
      "A working Starlink dish does not fix thick concrete or long corridors. We extend Starlink, fibre, and broadband WiFi across your home or office with mesh networking and, where needed, wired backhaul — indoors and outdoors — so bedrooms, offices, and outdoor zones stay usable.",
    highlights: ["Indoor & outdoor mesh", "Site survey & design", "Seamless roaming"],
    image: "/images/Whole-Premises.jpeg",
  
  },
  {
    id: "long-range",
    slug: "long-range",
    title: "Long-Range & Point-to-Point Networking",
    short: "Survey-led wireless links between separate buildings where mesh alone is not appropriate.",
    description:
      "When a gatehouse, warehouse, or second building sits beyond mesh range, we assess point-to-point wireless links so an existing connection can serve multiple structures. Feasibility, distance, throughput and equipment depend on line of sight, interference, terrain, mounting height and a site assessment.",
    highlights: ["Point-to-point links", "Line-of-sight planning", "High-throughput radios"],
    image: "/images/Long-Range.jpeg",
  },
  {
    id: "wisp-setup",
    slug: "wisp-setup",
    title: "WISP Technical Feasibility Assessment",
    short:
      "Preliminary technical planning for prospective wireless networks, subject to provider terms and independent regulatory confirmation.",
    description:
      "DataGram can assess topology, backhaul, coverage and equipment for a prospective wireless network. This is not a promise that resale is permitted or commercially feasible: customers must independently confirm licensing, spectrum, provider terms and other regulatory requirements before deployment.",
    highlights: ["Billing & vouchers", "Network design", "Reseller support"],
    image: "/images/WIFIWISP.jpeg",
  },
  {
    id: "backup-power",
    slug: "backup-power",
    title: "Connectivity Power Resilience Planning",
    short:
      "UPS and backup power sized so Starlink survives NEPA flickers and generator changeovers without mysterious offline loops.",
    description:
      "Most “Starlink is down” tickets after a grid blink are power problems, not dish faults. We design UPS and backup power so the dish and router ride through brief outages and generator transfers, with honest runtime targets instead of oversized banks you never recharge.",
    highlights: ["UPS & batteries", "Automatic failover", "Maintenance plans"],
    image: "/images/BackupPower.jpeg",
  },
  {
    id: "accessories",
    slug: "accessories",
    title: "Starlink Accessories",
    short: "Cables, access points, and mesh systems to extend and harden installations.",
    description:
      "We sell various Starlink accessories, including Gigabit Cables for high-speed links, Satellite Access Points that extend WiFi coverage, and wired or wireless satellite mesh systems for seamless connectivity.",
    highlights: ["Gigabit cables", "Satellite access points", "Wired & wireless mesh"],
    image: "/images/StarlinkAccessories.jpeg",
  },
  {
    id: "global-roaming",
    slug: "global-roaming",
    title: "Starlink Roaming & Maritime Plan Assistance",
    short:
      "Account and plan assistance for available roaming and maritime options, subject to current Starlink terms.",
    description:
      "DataGram can assist customers in reviewing available Starlink roaming and maritime plan options, including applicable Ocean Mode and Global Priority arrangements. Availability, eligibility, coverage and billing remain subject to Starlink's current terms. DataGram does not sell the subscription; customers pay Starlink directly. Installation and account or plan assistance are charged separately.",
    highlights: ["Plan-option guidance", "Ocean Mode and Global Priority assistance", "Separate installation scope"],
    image: "/images/StarlinkGloba.jpeg",
  },
  {
    id: "enterprise-plans",
    slug: "enterprise-plans",
    title: "Enterprise Connectivity Planning",
    short: "Business plan assistance with installation, networking and failover scoped after survey; performance varies by site and service class.",
    description:
      "Offices and organisations need the right Starlink plan class, clean mounting, and often dual-WAN or VLAN handoff — not only a residential kit on the roof. We assist with plan selection and pair the chosen service with professional installation and network design. Advertised or potential speeds are not guaranteed; observed performance varies by plan, congestion, obstruction, weather and site design.",
    highlights: ["Plan-class assistance", "Performance-aware design", "Failover options"],
    image: "/images/High-Speed.jpeg",
  },
  {
    id: "subscription-services",
    slug: "subscription-services",
    title: "Starlink Account & Plan Assistance",
    short: "Separate paid assistance with available Home, Business and organisation plan workflows.",
    description:
      "We assist customers with available Starlink account and plan workflows for homes, businesses and organisations. DataGram does not sell Starlink subscriptions: customers pay recurring subscription charges directly to Starlink. Assistance and installation are separate DataGram services and are quoted independently.",
    highlights: ["Home plan assistance", "Business plan assistance", "Separate installation quotations"],
    image: "/images/StarlinkSubscription.jpeg",
  },
];
