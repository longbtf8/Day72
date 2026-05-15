const prisma = require("../prisma/client.js");

exports.createUser = async (email, password) => {
  return await prisma.user.create({
    data: {
      email,
      password,
    },
  });
};

exports.findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: {
      email,
    },
  });
};
