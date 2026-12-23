import { createProductCommercialProfile, type ProductCommercialProfile } from "./commercial";

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: string;
  short: string;
  specs: Record<string, string>;
  whatsInBox: string[];
  description: string;
  installationAvailable: string;
  image?: string;
  images?: string[];
  commercial: ProductCommercialProfile;
};

const productSeeds: Omit<Product, "commercial">[] = [
  {
    id: "starlink-gen3v4",
    slug: "starlink-gen3v4",
    name: "Starlink Gen3 v4 Standard Dish",
    price: "N750,000",
    short: "High-speed Starlink kit with Wi‑Fi 6, IP67 rating and professional installation options.",
    description:
      "Starlink kit with an IP67-rated dish, Wi‑Fi 6 router and dual Ethernet. Actual service performance varies by plan, congestion, sky view, weather and location; professional installation is available separately.",
    specs: {
      "Dimensions": "594 x 383 x 39.7 mm (23.4\" x 15.07\" x 1.5\")",
      "Weight": "4.2 kg (7.9 lbs) with cable, 2.9 kg (6.4 lbs) without cable",
      "Antenna": "Electronic Phased Array, 110° field of view",
      "IP Rating": "IP67 dust and water resistant",
      "Power Consumption": "75-100W",
      "WiFi": "Wi-Fi 6 (802.11ax), tri-band, 4 x 4 MU-MIMO, WPA2 security",
      "Service Performance": "Varies by plan, congestion, sky view, weather and location; no speed or latency is guaranteed",
      "Connectivity": "2 x RJ45 Ethernet ports, Wi-Fi 6, up to 235 devices",
      "Operating Temperature": "-30°C to 50°C (-22°F to 122°F)",
      "Wind Resistance": "Operational up to 96 kph (60 mph)"
    },
    whatsInBox: [
      "Starlink dish (Dishy McFlatface)",
      "Wi-Fi router (298.6 x 120.4 x 43.4 mm)",
      "Power supply unit",
      "15 m (49.2 ft) Starlink cable",
      "1.5 m (4.92 ft) AC power cable"
    ],
    installationAvailable: "Installation Services, Pivot mount & Wi-Fi distribution services Available",
    image: "/images/products/starlink-gen3v4/StandardDish1.jpeg",
    images: [
      "/images/products/starlink-gen3v4/StandardDish1.jpeg",
      "/images/products/starlink-gen3v4/StandardDish11.jpeg"
    ]
  },
  {
    id: "starlink-flat-hp",
    slug: "starlink-flat-hp",
    name: "Starlink Flat High Performance Dish",
    price: "N4,000,000",
    short:
      "High-performance flat dish for organisations, marine, aviation and mobile deployments.",
    description:
      "The Starlink Flat High Performance dish is designed for high-speed, low-latency internet connectivity on-the-go, perfect for high-demand organisations, RVs, boats, and other vehicles.",
    specs: {
      Dimensions: "22.6 x 20.1 x 1.6 inches",
      Weight: "13 pounds",
      "Service Performance": "Varies by plan, congestion, sky view, weather, motion and location; no speed or latency is guaranteed",
      "Field of View": "140°",
      "Environmental Rating": "IP56",
      "Power Consumption": "110-150 W/hour",
      Connectivity: "Wi‑Fi 6",
      "Wind Rating": "Survivable 280 kph (174 mph+)",
      "Operating Temp": "-30°C to 50°C",
    },
    whatsInBox: [
      "Starlink Flat High Performance dish",
      "Wedge mount",
      "Power supply (100-240V)",
      "Power supply mount",
      "25 m Starlink cable",
      "5 m Ethernet cable",
      "1.8 m AC cable",
    ],
    installationAvailable:
      "Installation, configuration and Wi‑Fi distribution services available",
    image: "/images/products/starlink-flat-hp/FlatHighperformanceversion.jpeg",
    images: [
      "/images/products/starlink-flat-hp/FlatHighperformanceversion.jpeg",
      "/images/products/starlink-flat-hp/FlatHighperformanceversion1.jpeg",
      "/images/products/starlink-flat-hp/FlatHighperformanceversion11.jpeg",
    ],
  },
  {
    id: "starlink-mini",
    slug: "starlink-mini",
    name: "Starlink Mini",
    price: "N450,000",
    short:
      "Compact, portable Starlink kit with integrated Wi‑Fi router — ideal for travel and small-scale users.",
    description:
      "Starlink Mini is a compact, portable satellite internet kit designed for on-the-go connectivity and small scale users. It's a travel-friendly version of the standard Starlink V4 dish, integrating a Wi‑Fi router directly into the dish for simplified setup.",
    specs: {
      Size: "11.8 x 10.2 inches; 1.5 inches thick",
      Weight: "2.6 pounds (with kickstand)",
      "Service Performance": "Varies by plan, congestion, sky view, weather and location; no speed or latency is guaranteed",
      Power: "External power supply (12–48V compatible); 20–40W",
      WiFi: "Integrated dual-band Wi‑Fi 5; supports up to 128 devices",
      "Field of View": "110°",
      "Windspeed Rating": "60 mph",
      Router: "Integrated dual-band Wi‑Fi 5 with 1 Ethernet port; WPA2",
      Compatibility: "Works with Starlink Roam plan only; supports up to 3 Starlink Mesh Nodes",
    },
    whatsInBox: [
      "Starlink Mini dish with integrated router",
      "Kickstand",
      "External power supply",
      "Starlink cable (length may vary)",
      "AC power cable",
    ],
    installationAvailable:
      "Installation Services and Wi‑Fi distribution services available",
    image: "/images/products/starlink-mini/StarlinkMini11.jpeg",
    images: [
      "/images/products/starlink-mini/StarlinkMini1.jpeg",
      "/images/products/starlink-mini/StarlinkMini11.jpeg",
      "/images/products/starlink-mini/StarlinkMini111.jpeg",
    ],
  },
  {
    id: "starlink-pivot-mount",
    slug: "starlink-pivot-mount",
    name: "Starlink Pivot Mounting Accessories",
    price: "N150,000",
    short:
      "Heavy-duty pivot mount for precise Starlink dish tilt and angle — Gen 3 (V4) compatible.",
    description:
      "A heavy-duty pivot mount that lets you tilt and angle your Starlink dish precisely for maximum sky view clearance. Suitable for corrugated iron, concrete flat roofs, and parapet walls. Compatible with Starlink Gen 3 (V4) standard and Flat High Performance dishes. Includes all hardware required for a secure, weather-resistant installation.",
    specs: {
      Compatibility: "Starlink Gen 3 (V4) standard and Flat High Performance dishes",
      Mount: "Heavy-duty pivot / tilt mount",
      Surfaces: "Corrugated iron, concrete flat roofs, parapet walls",
      Hardware: "Full installation hardware included",
      Use: "Precise dish angle for maximum sky view clearance",
    },
    whatsInBox: [
      "Pivot mount base",
      "Mounting hardware kit",
      "Fasteners for common roof types",
    ],
    installationAvailable:
      "Installation Services, Pivot mount & Wi-Fi distribution services Available",
    image: "/images/products/starlink-pivot-mount/StarlinkPivotMountingAccessories.jpeg",
    images: [
      "/images/products/starlink-pivot-mount/StarlinkPivotMountingAccessories.jpeg",
    ],
  },
  {
    id: "starlink-mesh-router",
    slug: "starlink-mesh-router",
    name: "Starlink Mesh Router",
    price: "N250,000",
    short:
      "Official Starlink Mesh Router to extend Wi‑Fi across larger homes, compounds and multi-room offices.",
    description:
      "The official Starlink Mesh Router extends your Starlink WiFi coverage across larger homes, compounds, and multi-room offices. Designed specifically for Starlink systems — no third-party configuration required — and works with Gen 3 (V4) Starlink hardware. Connects wirelessly to your existing Starlink router without additional cabling. Each unit adds coverage and maintains a single network name across the whole property. Ideal for homes above 200 sqm, duplexes, and estate compounds.",
    specs: {
      Compatibility: "Starlink Gen 3 (V4) hardware",
      Connection: "Wireless mesh to existing Starlink router",
      Network: "Single network name across the property",
      IdealFor: "Homes above 200 sqm, duplexes, estate compounds",
      Setup: "Starlink-native — no third-party configuration required",
    },
    whatsInBox: [
      "Starlink Mesh Router",
      "Power supply",
      "Quick start guide",
    ],
    installationAvailable:
      "Installation Services and Wi‑Fi distribution services available",
    image: "/images/products/starlink-mesh-router/StarlinkMeshRouter.jpeg",
    images: [
      "/images/products/starlink-mesh-router/StarlinkMeshRouter.jpeg",
    ],
  },
  {
    id: "starlink-gen3-45m-cable",
    slug: "starlink-gen3-45m-cable",
    name: "45-Metre Starlink Gen 3 Cable",
    price: "N250,000",
    short:
      "Official 45 m Starlink Gen 3 flat cable for long dish-to-router runs on Gen 3 (V4) kits.",
    description:
      "The official 45-metre Starlink Gen 3 flat cable extends the distance between your dish and router, solving installation challenges where the standard cable length is insufficient. Compatible with Starlink Gen 3 (V4) hardware only — not backwards compatible with Gen 2. Flat profile cable designed for discreet wall and floor routing, and includes the proprietary Starlink connector — no adapters required. Suitable for large buildings, multi-floor routing, or installations where the dish must be mounted far from the living or office space.",
    specs: {
      Length: "45 metres",
      Compatibility: "Starlink Gen 3 (V4) only — not compatible with Gen 2",
      Profile: "Flat cable for discreet wall and floor routing",
      Connector: "Proprietary Starlink connector — no adapters required",
      Use: "Long dish-to-router runs on large or multi-floor sites",
    },
    whatsInBox: [
      "45 m Starlink Gen 3 flat cable",
      "Integrated proprietary Starlink connectors",
    ],
    installationAvailable:
      "Installation Services and cable routing available",
    image: "/images/products/starlink-gen3-45m-cable/StarlinkGen3Cable45m.jpeg",
    images: [
      "/images/products/starlink-gen3-45m-cable/StarlinkGen3Cable45m.jpeg",
    ],
  },
  {
    id: "wireless-long-range-wifi-mesh",
    slug: "wireless-long-range-wifi-mesh",
    name: "Wireless Long Range WiFi Mesh / Repeater Router",
    price: "N150,000",
    short:
      "Wireless long-range WiFi repeater to extend Starlink coverage without extra cabling.",
    description:
      "A wireless long-range WiFi mesh and repeater router that extends Starlink WiFi coverage across large homes, offices, and compounds where the Starlink router alone does not reach. Works in wireless repeater mode with no cabling needed, projecting signal across open spaces and through thick concrete walls common in Nigerian construction. Compatible with Starlink and any other internet source. Suitable for homes, SME offices, schools, and estate common areas.",
    specs: {
      Mode: "Wireless repeater / mesh",
      Compatibility: "Starlink and any other internet source",
      Range: "Long-range projection; suited to thick concrete walls",
      Cabling: "No Ethernet required — wireless extension",
      IdealFor: "Homes, SME offices, schools, estate common areas",
    },
    whatsInBox: [
      "Wireless long range WiFi mesh / repeater router",
      "Power adapter",
    ],
    installationAvailable:
      "Installation Services and Wi‑Fi distribution services available",
    image: "/images/products/wireless-long-range-wifi-mesh/WirelessLongRangeWifiMeshRepeaterRouter.jpeg",
    images: [
      "/images/products/wireless-long-range-wifi-mesh/WirelessLongRangeWifiMeshRepeaterRouter.jpeg",
    ],
  },
  {
    id: "wired-long-range-wifi-mesh",
    slug: "wired-long-range-wifi-mesh",
    name: "Wired Long Range WiFi Mesh / Repeater Router",
    price: "N150,000",
    short:
      "Wired long-range WiFi access point for strongest Starlink coverage over Ethernet.",
    description:
      "A wired long-range WiFi mesh and repeater router that works as a wired access point via Ethernet for the strongest, most stable signal. Extends Starlink WiFi coverage across large homes, offices, and compounds where the Starlink router alone does not reach. Ideal when your building is already cabled — Ethernet backhaul delivers reliable coverage through thick concrete walls common in Nigerian construction. Compatible with Starlink and any other internet source. Suitable for homes, SME offices, schools, and estate common areas.",
    specs: {
      Mode: "Wired access point (Ethernet)",
      Compatibility: "Starlink and any other internet source",
      Range: "Long-range projection; suited to thick concrete walls",
      Cabling: "Ethernet backhaul for strongest signal",
      IdealFor: "Homes, SME offices, schools, estate common areas",
    },
    whatsInBox: [
      "Wired long range WiFi mesh / repeater router",
      "Power adapter",
      "Ethernet cable",
    ],
    installationAvailable:
      "Installation Services and Wi‑Fi distribution services available",
    image: "/images/products/wired-long-range-wifi-mesh/WiredLongRangeWifiMeshRepeaterRouter.jpeg",
    images: [
      "/images/products/wired-long-range-wifi-mesh/WiredLongRangeWifiMeshRepeaterRouter.jpeg",
    ],
  },
];

export const products: Product[] = productSeeds.map((product) => ({
  ...product,
  commercial: createProductCommercialProfile(product.id, product.price),
}));
