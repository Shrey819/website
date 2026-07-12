export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  menuDescription: string;
  highlights: string[];
  visualKey: "sensors" | "plcs" | "drives";
};
