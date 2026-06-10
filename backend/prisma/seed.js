import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories = [
  "Audio",
  "Wearables",
  "Accessories",
  "Computing",
  "Photography",
  "Smart Home",
];

const products = [
  {
    name: "Sony WH-1000XM5 Headphones",
    description:
      "Industry-leading noise cancellation with premium sound quality, 30-hour battery, and multipoint connection.",
    price: 349.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop",
    category: "Audio",
    rating: 4.8,
    ratingCount: 124,
  },
  {
    name: "Apple Watch Series 9",
    description:
      "Advanced health sensors, always-on Retina display, and seamless iPhone integration for fitness tracking.",
    price: 399.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop",
    category: "Wearables",
    rating: 4.7,
    ratingCount: 98,
  },
  {
    name: "Peak Design Everyday Backpack",
    description:
      "Weatherproof 20L backpack with modular dividers, laptop sleeve, and ergonomic straps for daily carry.",
    price: 259.99,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.6,
    ratingCount: 76,
  },
  {
    name: "Keychron K2 Mechanical Keyboard",
    description:
      "Wireless mechanical keyboard with RGB backlight, hot-swappable switches, and Mac/Windows compatibility.",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c5e0a04?w=500&auto=format&fit=crop",
    category: "Computing",
    rating: 4.5,
    ratingCount: 210,
  },
  {
    name: "Logitech MX Master 3S",
    description:
      "Ergonomic wireless mouse with 8K DPI sensor, quiet clicks, and multi-device connectivity.",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&auto=format&fit=crop",
    category: "Computing",
    rating: 4.8,
    ratingCount: 342,
  },
  {
    name: "JBL Flip 6 Speaker",
    description:
      "Portable waterproof Bluetooth speaker with powerful bass and 12 hours of playtime.",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop",
    category: "Audio",
    rating: 4.4,
    ratingCount: 167,
  },
  {
    name: "Logitech Brio 4K Webcam",
    description:
      "Ultra HD webcam with HDR, auto light correction, and Windows Hello facial recognition support.",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1587826080692-f439cd2b70f3?w=500&auto=format&fit=crop",
    category: "Photography",
    rating: 4.3,
    ratingCount: 89,
  },
  {
    name: "Anker 7-in-1 USB-C Hub",
    description:
      "Compact hub with 4K HDMI, 100W PD charging, SD/microSD slots, and 3 USB 3.0 ports.",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.2,
    ratingCount: 445,
  },
  {
    name: "Bose QuietComfort Earbuds II",
    description:
      "True wireless earbuds with world-class noise cancellation and personalized sound calibration.",
    price: 279.99,
    image:
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop",
    category: "Audio",
    rating: 4.6,
    ratingCount: 156,
  },
  {
    name: "Samsung Galaxy Watch 6",
    description:
      "Advanced sleep coaching, body composition analysis, and seamless Galaxy ecosystem integration.",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&auto=format&fit=crop",
    category: "Wearables",
    rating: 4.5,
    ratingCount: 112,
  },
  {
    name: "Belkin 3-in-1 MagSafe Charger",
    description:
      "Charge iPhone, Apple Watch, and AirPods simultaneously with MagSafe fast charging.",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1591290619762-c588f1e4e4a2?w=500&auto=format&fit=crop",
    category: "Accessories",
    rating: 4.1,
    ratingCount: 78,
  },
  {
    name: "Razer DeathAdder V3",
    description:
      "Ultra-lightweight gaming mouse with Focus Pro 30K sensor and 90-hour battery life.",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1615663244707-f6fa0c5114aa?w=500&auto=format&fit=crop",
    category: "Computing",
    rating: 4.7,
    ratingCount: 289,
  },
  {
    name: "Canon EOS M50 Mark II",
    description:
      "Mirrorless camera with 24.1MP sensor, 4K video, and vlogging-friendly flip screen.",
    price: 649.99,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&auto=format&fit=crop",
    category: "Photography",
    rating: 4.6,
    ratingCount: 54,
  },
  {
    name: "Amazon Echo Dot 5th Gen",
    description:
      "Smart speaker with improved audio, Alexa voice control, and smart home hub capabilities.",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop",
    category: "Smart Home",
    rating: 4.3,
    ratingCount: 523,
  },
  {
    name: "Philips Hue Starter Kit",
    description:
      "Smart lighting kit with color bulbs, bridge hub, and app control for 16 million colors.",
    price: 199.99,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&auto=format&fit=crop",
    category: "Smart Home",
    rating: 4.5,
    ratingCount: 198,
  },
  {
    name: "DJI Mini 3 Drone",
    description:
      "Lightweight 4K camera drone with 38-minute flight time and intelligent flight modes.",
    price: 759.99,
    image:
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=500&auto=format&fit=crop",
    category: "Photography",
    rating: 4.8,
    ratingCount: 67,
  },
];

const sampleReviews = [
  { rating: 5, comment: "Absolutely love this product! Exceeded my expectations." },
  { rating: 4, comment: "Great quality and fast shipping. Would recommend." },
  { rating: 5, comment: "Best purchase I've made this year. Works flawlessly." },
  { rating: 3, comment: "Good product but slightly overpriced for what you get." },
  { rating: 4, comment: "Solid build quality. Happy with my purchase." },
];

async function main() {
  console.log("Seeding database...");

  await prisma.review.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  const categoryMap = {};
  for (const name of categories) {
    const cat = await prisma.category.create({ data: { name } });
    categoryMap[name] = cat.id;
  }

  const hashedAdminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.upsert({
    where: { email: "admin@shophub.com" },
    update: { role: "ADMIN" },
    create: {
      name: "Admin User",
      email: "admin@shophub.com",
      password: hashedAdminPassword,
      role: "ADMIN",
    },
  });

  const demoPassword = await bcrypt.hash("demo123", 10);
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@shophub.com" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@shophub.com",
      password: demoPassword,
    },
  });

  for (const product of products) {
    const { category, rating, ratingCount, ...data } = product;
    await prisma.product.create({
      data: {
        ...data,
        categoryId: categoryMap[category],
        rating,
        ratingCount,
      },
    });
  }

  const allProducts = await prisma.product.findMany({ take: 5 });
  for (const product of allProducts) {
    const review = sampleReviews[product.id % sampleReviews.length];
    await prisma.review.create({
      data: {
        userId: demoUser.id,
        productId: product.id,
        rating: review.rating,
        comment: review.comment,
      },
    });
  }

  console.log(`Seeded ${categories.length} categories and ${products.length} products.`);
  console.log("Admin login: admin@shophub.com / admin123");
  console.log("Demo login: demo@shophub.com / demo123");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
