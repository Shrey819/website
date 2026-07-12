import type { Category } from "../types/category";

export const categories: Category[] = [
  {
    id: "cat-sensors",
    slug: "sensors",
    name: "Sensors and Switches",
    description: "Photoelectric, proximity, pressure, and limit sensors for factory automation.",
    menuDescription: "Detection, measurement, safety, and operator signalling parts.",
    highlights: ["Proximity sensors", "Photoelectric sensors", "Limit switches"],
    visualKey: "sensors",
  },
  {
    id: "cat-plcs",
    slug: "plcs",
    name: "PLCs and Controllers",
    description: "Controllers, I/O modules, HMIs, relays, and panel-control essentials.",
    menuDescription: "Controllers, I/O, HMI panels, relays, and panel power devices.",
    highlights: ["PLC CPUs", "I/O modules", "HMI panels"],
    visualKey: "plcs",
  },
  {
    id: "cat-drives",
    slug: "drives",
    name: "Drives and Motors",
    description: "Variable-frequency drives, servo systems, soft starters, and motor spares.",
    menuDescription: "Motor speed, motion-control, braking, and drive-panel components.",
    highlights: ["VFDs", "Servo systems", "Motor protection"],
    visualKey: "drives",
  },
];
