import { prismaClient } from "../application/database.js";
import { ResponseError } from "../error/response-error.js";
import {
  getUserValidation,
  loginuserValidation,
  registerUserValidation,
  updateUserValidation,
} from "../validation/user-validation.js";
import { validate } from "../validation/validation.js";
import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";

const register = async (request) => {
  const user = validate(registerUserValidation, request);

  const countUser = await prismaClient.user.count({
    where: {
      username: user.username,
    },
  });

  if (countUser === 1) {
    throw new ResponseError(409, "user already exist");
  }

  user.password = await bcrypt.hash(user.password, 10);

  return prismaClient.user.create({
    data: user,
    select: {
      name: true,
      username: true,
    },
  });
};

const login = async (request) => {
  const loginRequest = validate(loginuserValidation, request);

  const user = await prismaClient.user.findUnique({
    where: {
      username: loginRequest.username,
    },

    select: {
      username: true,
      password: true,
    },
  });

  if (!user) {
    throw new ResponseError(401, "password or username incorrect");
  }

  const isPasswordValid = await bcrypt.compare(
    loginRequest.password,
    user.password
  );

  if (!isPasswordValid) {
    console.log("anjay");
    throw new ResponseError(401, "password or username incorrect");
  }

  const token = uuid().toString();

  return prismaClient.user.update({
    where: {
      username: user.username,
    },

    data: {
      token: token,
    },

    select: {
      token: true,
    },
  });
};

const getuser = async (username) => {
  const userName = validate(getUserValidation, username);

  const user = await prismaClient.user.findUnique({
    where: {
      username: userName,
    },

    select: {
      username: true,
      name: true,
    },
  });

  if (!user) {
    throw new ResponseError(404, "user not found");
  }

  return user;
};

const updateUser = async (request) => {
  const user = validate(updateUserValidation, request);

  const totalUserInDatabase = await prismaClient.user.count({
    where: {
      username: user.username,
    },
  });

  if (totalUserInDatabase !== 1) {
    throw new ResponseError(404, "user not found");
  }

  const data = {};

  if (user.name) {
    data.name = user.name;
  }

  if (user.password) {
    data.password = await bcrypt.hash(user.password, 10);
  }

  return prismaClient.user.update({
    where: {
      username: user.username,
    },

    data: data,

    select: {
      username: true,
      name: true,
    },
  });
};

const logout = async (username) => {
  username = validate(getUserValidation, username);

  const user = await prismaClient.user.findUnique({
    where: {
      username: username,
    },
  });

  if (!user) {
    throw new ResponseError(404, "user not found");
  }

  return prismaClient.user.update({
    where: {
      username: username,
    },

    data: {
      token: null,
    },

    select: {
      username: true,
    },
  });
};

export default {
  register,
  login,
  getuser,
  updateUser,
  logout,
};
