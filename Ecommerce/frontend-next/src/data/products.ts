import type { Product } from "../types/product";

type ProductSeed = Omit<Product, "id" | "slug" | "category" | "categorySlug" | "featured" | "createdAt">;

type CategoryProductGroup = {
  category: string;
  categorySlug: string;
  products: ProductSeed[];
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const productGroups: CategoryProductGroup[] = [
  {
    category: "Sensors and Switches",
    categorySlug: "sensors",
    products: [
      { name: "M18 Inductive Proximity Sensor", brand: "Omron", sku: "APS-SEN-M18-01", price: 42.5, originalPrice: 52, discountPercentage: 18, rating: 4.6, reviewCount: 38, inStock: true, image: "Sensor", shortDescription: "Rugged metal-body sensor for machine-position detection." },
      { name: "Retroreflective Photoelectric Sensor", brand: "Mitsubishi Electric", sku: "APS-SEN-PHOTO", price: 58, originalPrice: 69, discountPercentage: 16, rating: 4.7, reviewCount: 42, inStock: true, image: "Photoeye", shortDescription: "Reliable object detection for conveyors and assembly lines." },
      { name: "Emergency Stop Push Button", brand: "Omron", sku: "APS-PB-ESTOP", price: 18.9, rating: 4.5, reviewCount: 53, inStock: true, image: "E-Stop", shortDescription: "Industrial emergency stop for control panels and machines." },
      { name: "Flush Mount Limit Switch", brand: "Schneider Electric", sku: "APS-LIM-FLUSH", price: 31.25, rating: 4.2, reviewCount: 21, inStock: false, image: "Limit", shortDescription: "Compact mechanical limit switch for guarded machine positions." },
      { name: "Pressure Transmitter 0-10 Bar", brand: "ABB", sku: "APS-PRS-10B", price: 96, originalPrice: 118, discountPercentage: 19, rating: 4.4, reviewCount: 17, inStock: true, image: "Pressure", shortDescription: "Process pressure transmitter for pneumatic and hydraulic systems." },
      { name: "Capacitive Level Sensor", brand: "Siemens", sku: "APS-CAP-LVL", price: 74.5, rating: 4.1, reviewCount: 13, inStock: true, image: "Level", shortDescription: "Capacitive sensor for powders, pellets, and liquid level detection." },
      { name: "Safety Door Interlock Switch", brand: "Allen-Bradley", sku: "APS-SAF-LOCK", price: 142, originalPrice: 169, discountPercentage: 16, rating: 4.8, reviewCount: 29, inStock: true, image: "Safety", shortDescription: "Guard door interlock switch for safe machine access control." },
      { name: "Fiber Optic Sensor Amplifier", brand: "Omron", sku: "APS-FIB-AMP", price: 88.75, rating: 4.3, reviewCount: 18, inStock: false, image: "Fiber", shortDescription: "Amplifier module for tight-space detection and transparent objects." },
      { name: "Magnetic Reed Sensor", brand: "Mitsubishi Electric", sku: "APS-REED-MAG", price: 22.4, rating: 4.0, reviewCount: 11, inStock: true, image: "Reed", shortDescription: "Cylinder-position reed sensor for pneumatic automation." },
      { name: "Rotary Encoder 1024 PPR", brand: "Siemens", sku: "APS-ENC-1024", price: 128, originalPrice: 146, discountPercentage: 12, rating: 4.6, reviewCount: 25, inStock: true, image: "Encoder", shortDescription: "Incremental encoder for conveyor speed and position feedback." },
      { name: "Diffuse Photo Sensor", brand: "Schneider Electric", sku: "APS-DIF-PHOTO", price: 46.2, rating: 3.9, reviewCount: 9, inStock: true, image: "Diffuse", shortDescription: "Diffuse sensor for direct object detection without reflector setup." },
      { name: "Panel Mount Selector Switch", brand: "ABB", sku: "APS-SEL-3POS", price: 16.8, rating: 4.2, reviewCount: 34, inStock: false, image: "Switch", shortDescription: "Three-position selector switch for control panels and operator stations." },
    ],
  },
  {
    category: "PLCs and Controllers",
    categorySlug: "plcs",
    products: [
      { name: "Compact PLC CPU with 24 I/O", brand: "Siemens", sku: "APS-PLC-24IO", price: 318, originalPrice: 365, discountPercentage: 13, rating: 4.8, reviewCount: 24, inStock: true, image: "PLC", shortDescription: "Compact controller for packaging, pumps, and small machines." },
      { name: "7 Inch Industrial HMI Panel", brand: "Schneider Electric", sku: "APS-HMI-07", price: 245, rating: 4.4, reviewCount: 19, inStock: true, image: "HMI", shortDescription: "Touch operator panel for machine visualization and control." },
      { name: "24VDC Control Relay Module", brand: "Allen-Bradley", sku: "APS-REL-24V", price: 24.75, rating: 4.3, reviewCount: 16, inStock: true, image: "Relay", shortDescription: "Panel relay module for signal isolation and interlocking." },
      { name: "Remote I/O Expansion Block", brand: "Omron", sku: "APS-RIO-16", price: 154, originalPrice: 179, discountPercentage: 14, rating: 4.5, reviewCount: 22, inStock: true, image: "I/O", shortDescription: "Remote I/O block for distributed machine-control architectures." },
      { name: "DIN Rail Power Supply 10A", brand: "ABB", sku: "APS-PSU-10A", price: 86.5, rating: 4.6, reviewCount: 40, inStock: true, image: "PSU", shortDescription: "24VDC DIN rail supply for PLC panels and field devices." },
      { name: "Ethernet Communication Module", brand: "Mitsubishi Electric", sku: "APS-COM-ETH", price: 212, originalPrice: 245, discountPercentage: 13, rating: 4.1, reviewCount: 12, inStock: false, image: "Ethernet", shortDescription: "Industrial Ethernet module for controller network expansion." },
      { name: "Safety Relay Controller", brand: "Schneider Electric", sku: "APS-SAF-REL", price: 132.4, rating: 4.7, reviewCount: 31, inStock: true, image: "Safety Relay", shortDescription: "Safety relay controller for E-stop and guard-monitoring circuits." },
      { name: "Analog Input Module 8 Channel", brand: "Siemens", sku: "APS-AI-8CH", price: 176, rating: 4.4, reviewCount: 14, inStock: true, image: "Analog", shortDescription: "Analog input expansion for pressure, temperature, and level signals." },
      { name: "Temperature Controller PID", brand: "Omron", sku: "APS-PID-TEMP", price: 69.8, originalPrice: 84, discountPercentage: 17, rating: 4.2, reviewCount: 20, inStock: true, image: "PID", shortDescription: "Panel temperature controller for ovens, sealers, and process loops." },
      { name: "Industrial Panel Meter", brand: "Allen-Bradley", sku: "APS-MTR-PANEL", price: 52.2, rating: 3.8, reviewCount: 8, inStock: false, image: "Meter", shortDescription: "Digital panel meter for displaying process and electrical values." },
      { name: "Micro PLC Starter Kit", brand: "Mitsubishi Electric", sku: "APS-PLC-START", price: 398, originalPrice: 455, discountPercentage: 13, rating: 4.9, reviewCount: 18, inStock: true, image: "Starter", shortDescription: "Starter kit with micro PLC, software cable, and training I/O board." },
      { name: "Solid State Relay 40A", brand: "ABB", sku: "APS-SSR-40A", price: 38.6, rating: 4.0, reviewCount: 27, inStock: true, image: "SSR", shortDescription: "Solid state relay for heater and high-cycle switching loads." },
    ],
  },
  {
    category: "Drives and Motors",
    categorySlug: "drives",
    products: [
      { name: "Three-Phase VFD 2 HP", brand: "ABB", sku: "APS-VFD-2HP", price: 186, originalPrice: 225, discountPercentage: 17, rating: 4.5, reviewCount: 31, inStock: true, image: "VFD", shortDescription: "Speed control drive for conveyors, fans, and pump systems." },
      { name: "400W Servo Motor Kit", brand: "Schneider Electric", sku: "APS-SRV-400", price: 392, originalPrice: 449, discountPercentage: 13, rating: 4.6, reviewCount: 27, inStock: false, image: "Servo", shortDescription: "Servo motor kit for precise indexing and motion control." },
      { name: "Soft Starter 15 kW", brand: "Siemens", sku: "APS-SS-15KW", price: 428, rating: 4.4, reviewCount: 16, inStock: true, image: "Soft", shortDescription: "Soft starter for reducing motor inrush current and mechanical stress." },
      { name: "AC Gear Motor 0.5 HP", brand: "Mitsubishi Electric", sku: "APS-GM-05HP", price: 214, originalPrice: 248, discountPercentage: 14, rating: 4.1, reviewCount: 10, inStock: true, image: "Gear", shortDescription: "Compact gear motor for conveyors and light-duty transfer systems." },
      { name: "Servo Drive 750W", brand: "Omron", sku: "APS-SD-750", price: 476, rating: 4.7, reviewCount: 23, inStock: true, image: "Servo Drive", shortDescription: "Servo amplifier for high-precision motion and synchronized axes." },
      { name: "Brake Resistor 500W", brand: "ABB", sku: "APS-BR-500", price: 64.5, rating: 3.9, reviewCount: 14, inStock: true, image: "Resistor", shortDescription: "Dynamic braking resistor for VFD deceleration applications." },
      { name: "Stepper Motor Driver", brand: "Schneider Electric", sku: "APS-STP-DRV", price: 118, originalPrice: 136, discountPercentage: 13, rating: 4.2, reviewCount: 19, inStock: false, image: "Stepper", shortDescription: "Stepper driver for indexing tables, feeders, and small automation axes." },
      { name: "VFD Keypad Remote Mount", brand: "Allen-Bradley", sku: "APS-VFD-KP", price: 39.9, rating: 4.0, reviewCount: 7, inStock: true, image: "Keypad", shortDescription: "Remote keypad kit for panel-mounted drive control and diagnostics." },
      { name: "Line Reactor 5A", brand: "Siemens", sku: "APS-LR-5A", price: 82, rating: 4.3, reviewCount: 13, inStock: true, image: "Reactor", shortDescription: "Input line reactor for drive protection and harmonic reduction." },
      { name: "Motor Protection Circuit Breaker", brand: "Schneider Electric", sku: "APS-MPCB-10", price: 71.25, originalPrice: 92, discountPercentage: 23, rating: 4.5, reviewCount: 33, inStock: true, image: "MPCB", shortDescription: "Adjustable motor protection breaker for panel feeders." },
      { name: "Encoder Feedback Cable", brand: "Omron", sku: "APS-CBL-ENC", price: 26.4, rating: 3.7, reviewCount: 6, inStock: false, image: "Cable", shortDescription: "Shielded feedback cable for servo encoder signal reliability." },
      { name: "Industrial Cooling Fan 230VAC", brand: "Mitsubishi Electric", sku: "APS-FAN-230", price: 48.8, rating: 4.2, reviewCount: 22, inStock: true, image: "Fan", shortDescription: "Panel cooling fan for VFD cabinets and drive enclosures." },
    ],
  },
];

export const products: Product[] = productGroups.flatMap((group, groupIndex) =>
  group.products.map((product, productIndex) => ({
    ...product,
    id: `p-${groupIndex + 1}${String(productIndex + 1).padStart(3, "0")}`,
    slug: slugify(product.name),
    category: group.category,
    categorySlug: group.categorySlug,
    featured: productIndex < 3,
    createdAt: `2026-0${(productIndex % 6) + 1}-${String(10 + productIndex).padStart(2, "0")}`,
  })),
);

