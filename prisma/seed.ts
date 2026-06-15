import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const demoUserId = "0566bb6d-4ae6-4f7c-9098-2fe26e813e04"; 

  // 🔥 Clear old data
  await prisma.product.deleteMany();

  // Create sample products
  await prisma.product.createMany({
  data: Array.from({ length: 25 }).map((_, i) => ({
    userId: demoUserId,
    name: `Product ${i + 1}`,
    price: (Math.random() * 90 + 10).toFixed(2),
    quantity: i % 3 === 0 ? 0 : i % 3 === 1 ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 15) + 6,
    lowStockAt: 5,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 7)),
  })),
});

  console.log("Seed data created successfully!");
  console.log(`Created 25 products for user ID: ${demoUserId}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });