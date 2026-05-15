const prisma = require("../prisma/client.js");
exports.getAllItems = async () => {
  return await prisma.item.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};

exports.createItem = async (name) => {
  return await prisma.item.create({
    data: {
      name,
    },
  });
};

exports.getItemById = async (id) => {
  return await prisma.item.findUnique({
    where: {
      id: parseInt(id),
    },
  });
};
