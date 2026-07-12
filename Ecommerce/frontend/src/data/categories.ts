import type { Category } from "../types/category";

export const categories: Category[] = [
  {
    id: "cat-sensors",
    slug: "sensors",
    name: "Sensors and Switches",
    description: "Photoelectric, proximity, pressure, and limit sensors for factory automation.",
    productCount: 620,
    image: "Sensor module placeholder",
  },
  {
    id: "cat-plcs",
    slug: "plcs",
    name: "PLCs and Controllers",
    description: "Controllers, I/O modules, HMIs, relays, and panel-control essentials.",
    productCount: 480,
    image: "PLC rack placeholder",
  },
  {
    id: "cat-drives",
    slug: "drives",
    name: "Drives and Motors",
    description: "Variable-frequency drives, servo systems, soft starters, and motor spares.",
    productCount: 540,
    image: "Drive unit placeholder",
  },
];
