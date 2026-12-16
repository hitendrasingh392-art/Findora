import { Category } from "../models/index.js";

export const DEFAULT_CATEGORIES = [
  { name: "Electronics", slug: "electronics", description: "Phones, laptops, earbuds, chargers, and gadgets" },
  { name: "ID Cards & Documents", slug: "id-cards-documents", description: "Student IDs, library cards, certificates, and passes" },
  { name: "Keys & Access Cards", slug: "keys-access-cards", description: "Room keys, bike keys, and smart access fobs" },
  { name: "Wallets & Bags", slug: "wallets-bags", description: "Wallets, backpacks, pouches, and purses" },
  { name: "Books & Stationery", slug: "books-stationery", description: "Textbooks, notebooks, calculators, and lab manuals" },
  { name: "Clothing & Accessories", slug: "clothing-accessories", description: "Jackets, glasses, watches, and umbrellas" },
  { name: "Water Bottles & Gear", slug: "water-bottles-gear", description: "Bottles, sports equipment, and helmets" },
  { name: "Other", slug: "other", description: "Miscellaneous campus items" },
];

export async function seedDefaultCategories() {
  for (const cat of DEFAULT_CATEGORIES) {
    await Category.updateOne(
      { slug: cat.slug },
      { $setOnInsert: cat },
      { upsert: true }
    );
  }
}
