import { products, type Product } from "@/data/products";

export type SolutionInput = { environment: "residential" | "commercial" | "industrial" | "maritime" | "remote"; users: number; coverage: boolean; portable: boolean; unreliablePower: boolean; existingInternet: boolean };
export type Recommendation = { title: string; reason: string; productIds: string[]; serviceSlugs: string[]; warnings: string[] };

export function recommendSolution(input: SolutionInput): Recommendation {
  if (input.environment === "maritime") return { title: "Maritime connectivity assessment", reason: "A maritime installation needs motion, mounting, power and current Starlink plan eligibility assessed together.", productIds: ["starlink-flat-hp"], serviceSlugs: ["global-roaming", "backup-power"], warnings: ["Hardware and service-plan suitability must be confirmed against current Starlink terms."] };
  if (input.coverage || input.users > 25) return { title: "Primary internet plus designed Wi-Fi distribution", reason: "The user count or coverage problem calls for a premises network design, not only a different internet terminal.", productIds: input.portable ? ["starlink-mini", "wired-long-range-wifi-mesh"] : ["starlink-gen3v4", "wired-long-range-wifi-mesh"], serviceSlugs: ["whole-premises", "sales-installation"], warnings: ["Access-point quantities depend on a site assessment."] };
  if (input.portable) return { title: "Portable connectivity set-up", reason: "Portability and modest user demand make the compact, lower-power catalogue option the useful starting point.", productIds: ["starlink-mini"], serviceSlugs: ["sales-installation"], warnings: ["Confirm plan availability and permitted use before purchase."] };
  if (input.existingInternet) return { title: "Improve the existing network first", reason: "An existing connection means coverage, cabling or resilience may be the priority rather than another internet service.", productIds: ["wired-long-range-wifi-mesh"], serviceSlugs: ["whole-premises", "backup-power"], warnings: ["A survey should identify whether the internet source or local network is the bottleneck."] };
  return { title: "Fixed-site Starlink assessment", reason: "A fixed home, office, industrial or remote site can start with the standard catalogue kit and a clear-sky installation assessment.", productIds: ["starlink-gen3v4"], serviceSlugs: ["sales-installation"], warnings: input.unreliablePower ? ["Include backup-power planning in the scope."] : ["Actual performance varies with plan, congestion, weather and sky view."] };
}

export type KitInput = { use: "fixed" | "portable" | "maritime"; environment: "home" | "business" | "harsh"; devices: number; lowPower: boolean; budget: "lowest" | "balanced" | "capability" };
export function selectKit(input: KitInput): Recommendation {
  if (input.use === "maritime" || input.environment === "harsh") return { title: "Starlink Flat High Performance", reason: "The catalogue positions this kit for mobile, marine and demanding organisational deployments.", productIds: ["starlink-flat-hp"], serviceSlugs: ["global-roaming", "backup-power"], warnings: ["Motion use and subscriptions remain subject to current Starlink availability and terms."] };
  if (input.use === "portable" || input.lowPower || input.budget === "lowest") return { title: "Starlink Mini", reason: "Compact equipment and the catalogue's 20–40 W range suit portable or power-constrained use.", productIds: ["starlink-mini"], serviceSlugs: ["sales-installation", "backup-power"], warnings: input.devices > 30 ? ["A separate Wi-Fi design may be needed for this device count."] : ["Confirm the current compatible subscription before purchase."] };
  return { title: "Starlink Gen3 v4 Standard", reason: "A fixed home or business installation benefits from the standard kit's Ethernet connectivity and Wi-Fi 6 router.", productIds: ["starlink-gen3v4"], serviceSlugs: ["sales-installation", "whole-premises"], warnings: ["A clear sky view and suitable mounting position are required."] };
}

export type WifiInput = { area: number; floors: number; zones: number; walls: "light" | "mixed" | "dense"; devices: number; ethernet: boolean; outdoor: boolean };
export function planWifi(input: WifiInput) {
  const base = Math.max(1, Math.ceil(input.area / (input.walls === "dense" ? 90 : input.walls === "mixed" ? 130 : 180)));
  const indicativeUnits = Math.max(base, input.floors, Math.ceil(input.zones / 3), Math.ceil(input.devices / 35)) + (input.outdoor ? 1 : 0);
  return { indicativeUnits, architecture: input.ethernet ? "Wired access points with Ethernet backhaul" : "Mesh or wireless extension, with cabling considered where practical", warnings: ["This is a preliminary quantity, not a guaranteed RF design.", input.walls === "dense" ? "Dense walls increase attenuation and make on-site testing especially important." : "Placement, interference and neighbouring networks can change the final design."] };
}

export type PointToPointInput = { distanceKm: number; lineOfSight: "clear" | "blocked" | "unknown"; capacity: "basic" | "business" | "high"; mounting: boolean; powerBothEnds: boolean; harsh: boolean };
export function planPointToPoint(input: PointToPointInput) {
  const unresolved = input.lineOfSight === "unknown" || !input.mounting || !input.powerBothEnds;
  const unsuitable = input.lineOfSight === "blocked";
  return { status: unsuitable ? "Not preliminarily suitable" : unresolved ? "Site survey required before feasibility can be assessed" : "Potentially suitable, subject to survey", reason: unsuitable ? "A known obstruction prevents a responsible link recommendation without an alternative path or relay." : "Distance alone cannot establish throughput; line of sight, spectrum conditions, mounting and power must be surveyed.", requirements: [input.capacity === "high" ? "High-capacity bridge equipment selected after spectrum assessment" : "Directional wireless bridge equipment", "Secure mounts and weather protection", input.harsh ? "Environmental protection and surge planning" : "Outdoor-rated cabling and grounding", "Power at both endpoints"] };
}

export type BatteryInput = { loads: number[]; batteryMode: "wh" | "ah" | "usable-wh"; capacity: number; voltage: number; usableFraction: number; efficiency: number; inverterOverheadWatts: number; desiredHours: number };
export function calculatePower(input: BatteryInput) {
  const equipmentLoad = input.loads.filter((v) => Number.isFinite(v) && v > 0).reduce((a, b) => a + b, 0);
  const combinedLoad = equipmentLoad + Math.max(0, input.inverterOverheadWatts);
  const nominalEnergy = input.batteryMode === "ah" ? input.capacity * input.voltage : input.capacity;
  const availableEnergy = input.batteryMode === "usable-wh" ? nominalEnergy * input.efficiency : nominalEnergy * input.usableFraction * input.efficiency;
  const runtimeHours = combinedLoad > 0 ? availableEnergy / combinedLoad : 0;
  const requiredNominalWh = combinedLoad > 0 ? combinedLoad * input.desiredHours / (input.usableFraction * input.efficiency) : 0;
  return { equipmentLoad, combinedLoad, nominalEnergy, availableEnergy, runtimeHours, requiredNominalWh, valid: combinedLoad > 0 && nominalEnergy > 0 && input.efficiency > 0 && input.efficiency <= 1 && input.usableFraction > 0 && input.usableFraction <= 1 };
}

export function parseNaira(display: string): number | null {
  const value = Number(display.replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) && value > 0 ? value : null;
}

export type CostLine = { id: string; label: string; amount: number | null; quantity: number; kind: "datagram" | "subscription"; priceIncludesVat: boolean };
export function calculateCosts(lines: CostLine[], months: number, vatRate = 0.075) {
  const known = lines.filter((line) => line.amount !== null);
  const quoteRequired = lines.filter((line) => line.amount === null);
  const oneTime = known.filter((line) => line.kind === "datagram").reduce((sum, line) => sum + line.amount! * line.quantity, 0);
  const recurring = known.filter((line) => line.kind === "subscription").reduce((sum, line) => sum + line.amount! * line.quantity, 0);
  const vat = known.filter((line) => line.kind === "datagram" && !line.priceIncludesVat).reduce((sum, line) => sum + line.amount! * line.quantity * vatRate, 0);
  return { oneTime, recurring, vat, firstMonth: oneTime + vat + recurring, periodTotal: oneTime + vat + recurring * months, incomplete: quoteRequired.length > 0, quoteRequired };
}

export function catalogueProduct(id: string): Product | undefined { return products.find((product) => product.id === id); }

