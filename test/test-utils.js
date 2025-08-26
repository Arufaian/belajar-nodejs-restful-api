import { prismaClient } from "../src/application/database.js";
import bcrypt from "bcrypt";

const removeTestUser = async () => {
  await prismaClient.user.deleteMany({
    where: {
      username: "test",
    },
  });
};

const addTestUser = async () => {
  await prismaClient.user.create({
    data: {
      username: "test",
      password: (await bcrypt.hash("rahasia", 10)).toString(),
      name: "test-user",
      token: "test",
    },
  });
};

const getTestUser = async () => {
  return prismaClient.user.findUnique({
    where: {
      username: "test",
    },
  });
};

const removeTestContact = async () => {
  return prismaClient.contact.deleteMany({
    where: {
      username: "test",
    },
  });
};

const createTestContact = async () => {
  return prismaClient.contact.create({
    data: {
      username: "test",
      firstName: "test",
      lastName: "test",
      phone: "081234567891",
      email: "test@example.com",
    },
  });
};

const createManyTestContact = async () => {
  for (let index = 0; index < 15; index++) {
    await prismaClient.contact.create({
      data: {
        username: "test",
        firstName: `test ${index}`,
        lastName: `test ${index}`,
        phone: `08123456789${index}`,
        email: `test${index}@example.com`,
      },
    });
  }
};

const getTestContact = async () => {
  return prismaClient.contact.findFirst({
    where: {
      username: "test",
    },

    select: {
      id: true,
      firstName: true,
      lastName: true,
      phone: true,
      email: true,
      username: true,
    },
  });
};

const removeAllTestAddresses = async () => {
  await prismaClient.address.deleteMany({
    where: {
      contact: {
        username: "test",
      },
    },
  });
};

const createTestAddress = async () => {
  const contact = await getTestContact();

  await prismaClient.address.create({
    data: {
      contactId: contact.id,
      street: "jalan-jalan kesana",
      city: "tangerang",
      province: "banten",
      country: "wakanda",
      postalCode: "15137",
    },
  });
};

const getTestAddress = async () => {
  return prismaClient.address.findFirst({
    where: {
      contact: {
        username: "test",
      },
    },
  });
};

export {
  removeTestUser,
  addTestUser,
  getTestUser,
  removeTestContact,
  createTestContact,
  getTestContact,
  createManyTestContact,
  removeAllTestAddresses,
  createTestAddress,
  getTestAddress,
};
