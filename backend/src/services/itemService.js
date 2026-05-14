import prisma from '../prisma/client.js';

export const getAllItems = async () => {
  return await prisma.item.findMany({
    orderBy: {
      createdAt: 'desc'
    }
  });
};

export const createItem = async (name) => {
  return await prisma.item.create({
    data: {
      name
    }
  });
};
