const { PrismaClient } = require('@prisma/client');

// Khởi tạo Prisma Client mặc định (Dùng engine Rust tích hợp sẵn)
// Prisma sẽ tự động đọc biến DATABASE_URL trong .env để kết nối
const prisma = new PrismaClient();

module.exports = prisma;
