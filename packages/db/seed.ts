import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create store
  const store = await prisma.store.create({
    data: {
      name: "FreshMart Central",
      subdomain: "freshmart",
      address: "123 Market Street, Downtown, NY 10001",
      lat: 40.7128,
      lng: -74.006,
      openingHours: {
        mon: { open: "08:00", close: "21:00" },
        tue: { open: "08:00", close: "21:00" },
        wed: { open: "08:00", close: "21:00" },
        thu: { open: "08:00", close: "21:00" },
        fri: { open: "08:00", close: "22:00" },
        sat: { open: "09:00", close: "22:00" },
        sun: { open: "09:00", close: "20:00" },
      },
    },
  });

  // Create admin user
  const adminPassword = await hash("admin123", 12);
  await prisma.user.create({
    data: {
      email: "admin@freshmart.com",
      name: "Store Admin",
      password: adminPassword,
      role: "ADMIN",
      storeId: store.id,
    },
  });

  // Create customer user
  const customerPassword = await hash("customer123", 12);
  await prisma.user.create({
    data: {
      email: "nirman@example.com",
      name: "Nirman",
      password: customerPassword,
      role: "CUSTOMER",
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Fresh Fruits", slug: "fruits", image: "/images/categories/fruits.jpg", storeId: store.id },
    }),
    prisma.category.create({
      data: { name: "Vegetables", slug: "vegetables", image: "/images/categories/vegetables.jpg", storeId: store.id },
    }),
    prisma.category.create({
      data: { name: "Dairy & Eggs", slug: "dairy", image: "/images/categories/dairy.jpg", storeId: store.id },
    }),
    prisma.category.create({
      data: { name: "Bakery", slug: "bakery", image: "/images/categories/bakery.jpg", storeId: store.id },
    }),
    prisma.category.create({
      data: { name: "Beverages", slug: "beverages", image: "/images/categories/beverages.jpg", storeId: store.id },
    }),
    prisma.category.create({
      data: { name: "Snacks", slug: "snacks", image: "/images/categories/snacks.jpg", storeId: store.id },
    }),
  ]);

  const [fruits, vegetables, dairy, bakery, beverages, snacks] = categories;

  // Create products
  const products = [
    // Fruits
    { sku: "FRT-001", name: "Organic Bananas", description: "Bundle of 6 perfectly ripe organic bananas. Sourced from sustainable farms.", price: 2.49, compareAt: 3.29, stock: 150, unit: "bunch", categoryId: fruits.id, isFresh: true, allergens: [], images: ["/images/products/bananas.jpg"] },
    { sku: "FRT-002", name: "Strawberries", description: "Fresh hand-picked strawberries, 500g punnet. Sweet and juicy.", price: 4.99, stock: 80, unit: "punnet", categoryId: fruits.id, isFresh: true, allergens: [], images: ["/images/products/strawberries.jpg"] },
    { sku: "FRT-003", name: "Avocados", description: "Ready-to-eat Hass avocados, pack of 3. Perfectly ripened.", price: 5.49, stock: 60, unit: "pack", categoryId: fruits.id, isFresh: true, allergens: [], images: ["/images/products/avocados.jpg"] },
    { sku: "FRT-004", name: "Honeycrisp Apples", description: "Crispy, sweet Honeycrisp apples. 1kg bag.", price: 3.99, stock: 120, unit: "kg", categoryId: fruits.id, isFresh: true, allergens: [], images: ["/images/products/apples.jpg"] },
    // Vegetables
    { sku: "VEG-001", name: "Baby Spinach", description: "Tender baby spinach leaves, pre-washed and ready to eat. 200g bag.", price: 2.99, stock: 90, unit: "bag", categoryId: vegetables.id, isFresh: true, allergens: [], images: ["/images/products/spinach.jpg"] },
    { sku: "VEG-002", name: "Cherry Tomatoes", description: "Sweet vine-ripened cherry tomatoes. 250g punnet.", price: 3.49, stock: 110, unit: "punnet", categoryId: vegetables.id, isFresh: true, allergens: [], images: ["/images/products/tomatoes.jpg"] },
    { sku: "VEG-003", name: "Broccoli", description: "Fresh broccoli crown, perfect for stir-fries and steaming.", price: 1.99, stock: 75, unit: "piece", categoryId: vegetables.id, isFresh: true, allergens: [], images: ["/images/products/broccoli.jpg"] },
    // Dairy
    { sku: "DAI-001", name: "Whole Milk", description: "Farm-fresh whole milk, 2 litres. Pasteurized and homogenized.", price: 3.29, stock: 200, unit: "bottle", categoryId: dairy.id, allergens: ["milk"], images: ["/images/products/milk.jpg"] },
    { sku: "DAI-002", name: "Free-Range Eggs", description: "12 large free-range eggs from happy hens.", price: 5.99, stock: 150, unit: "dozen", categoryId: dairy.id, allergens: ["eggs"], images: ["/images/products/eggs.jpg"] },
    { sku: "DAI-003", name: "Greek Yogurt", description: "Thick and creamy Greek yogurt. 500g tub. High in protein.", price: 4.49, stock: 85, unit: "tub", categoryId: dairy.id, allergens: ["milk"], images: ["/images/products/yogurt.jpg"] },
    // Bakery
    { sku: "BAK-001", name: "Sourdough Loaf", description: "Artisan sourdough bread, baked fresh today. Crusty exterior, soft interior.", price: 5.99, compareAt: 7.49, stock: 40, unit: "loaf", categoryId: bakery.id, isFresh: true, allergens: ["gluten", "wheat"], images: ["/images/products/sourdough.jpg"] },
    { sku: "BAK-002", name: "Croissants", description: "Buttery French croissants, pack of 4. Perfect for breakfast.", price: 4.49, stock: 55, unit: "pack", categoryId: bakery.id, isFresh: true, allergens: ["gluten", "wheat", "milk", "eggs"], images: ["/images/products/croissants.jpg"] },
    { sku: "BAK-003", name: "Chocolate Muffins", description: "Double chocolate muffins, pack of 4. Rich and indulgent.", price: 3.99, stock: 65, unit: "pack", categoryId: bakery.id, allergens: ["gluten", "wheat", "milk", "eggs", "soy"], images: ["/images/products/muffins.jpg"] },
    // Beverages
    { sku: "BEV-001", name: "Orange Juice", description: "Freshly squeezed orange juice, not from concentrate. 1 litre.", price: 4.99, stock: 100, unit: "bottle", categoryId: beverages.id, allergens: [], images: ["/images/products/orange-juice.jpg"] },
    { sku: "BEV-002", name: "Sparkling Water", description: "Natural mineral sparkling water, pack of 6 x 500ml bottles.", price: 3.99, stock: 130, unit: "pack", categoryId: beverages.id, allergens: [], images: ["/images/products/sparkling-water.jpg"] },
    { sku: "BEV-003", name: "Organic Green Tea", description: "Premium organic green tea, 20 tea bags. Antioxidant-rich.", price: 3.49, stock: 95, unit: "box", categoryId: beverages.id, allergens: [], images: ["/images/products/green-tea.jpg"] },
    // Snacks
    { sku: "SNK-001", name: "Mixed Nuts", description: "Premium roasted mixed nuts: almonds, cashews, pecans, walnuts. 300g.", price: 6.99, stock: 70, unit: "bag", categoryId: snacks.id, allergens: ["tree nuts"], images: ["/images/products/mixed-nuts.jpg"] },
    { sku: "SNK-002", name: "Dark Chocolate Bar", description: "70% cacao dark chocolate, 100g. Rich and smooth Belgian chocolate.", price: 3.49, compareAt: 4.29, stock: 110, unit: "bar", categoryId: snacks.id, allergens: ["milk", "soy"], images: ["/images/products/chocolate.jpg"] },
    { sku: "SNK-003", name: "Rice Crackers", description: "Light and crispy rice crackers with sea salt. 150g pack.", price: 2.99, stock: 85, unit: "pack", categoryId: snacks.id, allergens: ["soy"], images: ["/images/products/rice-crackers.jpg"] },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: {
        ...product,
        storeId: store.id,
        price: product.price,
        compareAt: product.compareAt || null,
        isFresh: product.isFresh || false,
      },
    });
  }

  console.log(`✅ Created store: ${store.name}`);
  console.log(`✅ Created ${categories.length} categories`);
  console.log(`✅ Created ${products.length} products`);
  console.log(`✅ Created admin user: admin@freshmart.com / admin123`);
  console.log(`✅ Created customer user: nirman@example.com / customer123`);
  console.log("\n🎉 Seed complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
