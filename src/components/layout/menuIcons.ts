import { BriefcaseMedical, Candy, Compass, Cookie, Cpu, Flame, Gem, Gift, Layers, Leaf, Package, PenTool, Pill, Printer, Scale, ScanLine, Shapes, Shirt, Sparkles, SprayCan, Target, Truck, Wallet, Watch, type LucideIcon } from "lucide-react";
import type { MenuIcon } from "@/content/menu";

export const menuIcons: Record<MenuIcon, LucideIcon> = {
  package: Package, shapes: Shapes, target: Target, pen: PenTool, gem: Gem, printer: Printer, layers: Layers, compass: Compass, scale: Scale, truck: Truck, wallet: Wallet, scan: ScanLine, gift: Gift,
  pharma: BriefcaseMedical, cosmetics: SprayCan, perfume: Sparkles, jewelry: Gem, watches: Watch, supplements: Pill, food: Cookie, chocolates: Candy, cbd: Leaf, candles: Flame, apparel: Shirt, electronics: Cpu,
};
