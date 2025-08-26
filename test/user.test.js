import supertest from "supertest";
import { web } from "../src/application/web.js";
import { prismaClient } from "../src/application/database.js";
import { logger } from "../src/application/logging.js";
import { addTestUser, getTestUser, removeTestUser } from "./test-utils.js";

describe("POST api users", () => {
  afterEach(async () => {
    await removeTestUser();
  });

  it("should register new user", async () => {
    const result = await supertest(web).post("/api/users").send({
      username: "rahasia",
      password: "rahasia",
      name: "alfian",
    });

    console.info(result.body);

    expect(result.body.data.username).toBe("alfianGanteng123");
    expect(result.body.data.name).toBe("alfian");
    expect(result.body.data.password).toBeUndefined();
  });

  it("should return an errors message when password or username is missing", async () => {
    const result = await supertest(web).post("/api/users").send({
      username: "",
      password: "rahasis",
      name: "joni",
    });

    logger.info(result.body);
    logger.info(result.status);
  });

  it("should return an errors message when user already exist", async () => {
    let result = await supertest(web).post("/api/users").send({
      username: "adminGanteng",
      password: "admin123",
      name: "usup",
    });

    logger.info(result.body);
    logger.info(result.status);

    result = await supertest(web).post("/api/users").send({
      username: "adminGanteng",
      password: "admin123",
      name: "usup",
    });

    logger.info(result.body);
    logger.info(result.status);
  });
});

describe("POST /api/users/login", () => {
  beforeEach(async () => {
    await addTestUser();
  });

  afterEach(async () => {
    await removeTestUser();
  });

  it("should successfully login", async () => {
    const result = await supertest(web).post("/api/users/login").send({
      username: "test",
      password: "rahasia",
    });

    expect(result.status).toBe(200);
    expect(result.body.data.token).toBeDefined();
    expect(result.body.data.token).not.toBe("test");
  });

  it("should return an error when username and password empty", async () => {
    const result = await supertest(web).post("/api/users/login").send({
      username: "",
      password: "",
    });

    logger.info(result.body);
    logger.info(result.status);
  });

  it("should return an arror when user type wrong 'username'", async () => {
    const result = await supertest(web).post("/api/users/login").send({
      username: "salah",
      password: "rahasia",
    });

    logger.info(result.body);
    logger.info(result.status);
  });

  it("should return an arror when user type wrong 'password'", async () => {
    const result = await supertest(web).post("/api/users/login").send({
      username: "test",
      password: "no",
    });

    logger.info(result.body);
    logger.info(result.status);
  });
});

describe("GET /api/users/current", () => {
  beforeEach(async () => {
    await addTestUser();
  });

  afterEach(async () => {
    await removeTestUser();
  });

  it("should get current user login", async () => {
    const result = await supertest(web)
      .get("/api/users/current")
      .set("Authorization", "test");

    // console.info(result);
    console.info(result.status);
    console.info(result.body);
  });

  it("should return an error when token is invalid", async () => {
    const result = await supertest(web)
      .get("/api/users/current")
      .set("Authorization", "salah");

    // console.info(result);
    console.info(result.status);
    console.info(result.body);
  });
});

describe("PATCH /api/users/current", () => {
  beforeEach(async () => {
    await addTestUser();
  });

  afterEach(async () => {
    await removeTestUser();
  });

  it("should update current user", async () => {
    const result = await supertest(web)
      .patch("/api/users/current")
      .set("Authorization", "test")
      .send({
        password: "secret",
        name: "ujang",
      });

    const user = await getTestUser();

    console.info(result.body.data);

    expect(result.body.data.username).toBe("test");
    expect(result.body.data.name).toBe("ujang");
  });
});

describe("DELETE /api/users/logout", () => {
  beforeEach(async () => {
    await addTestUser();
  });

  afterEach(async () => {
    await removeTestUser();
  });

  it("should logout", async () => {
    const result = await supertest(web)
      .delete("/api/users/logout")
      .set("Authorization", "test");

    console.info(result.body);
    console.info(result.status);

    const user = await getTestUser();

    console.info(user);
  });
});
