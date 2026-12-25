import { BatteryCharging, Calculator, Radio, Router, Search, ShoppingBasket, Wifi } from "lucide-react";

export const TOOL_PATHS = {
  centre: "/tools",
  solution: "/tools/solution-finder",
  kit: "/tools/starlink-kit-selector",
  wifi: "/tools/wifi-coverage-planner",
  pointToPoint: "/tools/point-to-point-planner",
  cost: "/tools/internet-cost-planner",
  power: "/tools/power-runtime-calculator",
  quote: "/tools/quote-builder",
} as const;

export const tools = [
  { id: "solution", path: TOOL_PATHS.solution, name: "Solution Finder", description: "Match your site, users, coverage and resilience needs to a practical DataGram solution.", icon: Search },
  { id: "kit", path: TOOL_PATHS.kit, name: "Starlink Kit Selector", description: "Compare verified catalogue kits for fixed, portable, business and maritime requirements.", icon: Router },
  { id: "wifi", path: TOOL_PATHS.wifi, name: "Wi-Fi Coverage Planner", description: "Build a preliminary coverage brief from property size, construction and cabling conditions.", icon: Wifi },
  { id: "point-to-point", path: TOOL_PATHS.pointToPoint, name: "Point-to-Point Planner", description: "Assess the information needed to connect separate buildings by wireless link.", icon: Radio },
  { id: "cost", path: TOOL_PATHS.cost, name: "Internet Cost Planner", description: "Separate known equipment costs, quotation items and direct subscription charges.", icon: Calculator },
  { id: "power", path: TOOL_PATHS.power, name: "Power Runtime Calculator", description: "Estimate combined load, battery runtime and energy required for backup operation.", icon: BatteryCharging },
  { id: "quote", path: TOOL_PATHS.quote, name: "Quote Builder", description: "Review products and planning briefs before a no-obligation quotation request.", icon: ShoppingBasket },
] as const;

export const TOOL_ROUTE_PATHS = tools.map((tool) => tool.path);

