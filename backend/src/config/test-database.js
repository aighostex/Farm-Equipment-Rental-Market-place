import prisma from "./database.js";

async function testDatabaseConnection() {
  try {
    const result = await prisma.$queryRaw`SELECT 1 AS connection_test`;

    console.log("Database connected successfully!");
    console.log("Test result:", result);
  } catch (error) {
    console.error("Database connection failed:");
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabaseConnection();