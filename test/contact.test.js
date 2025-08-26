import supertest from "supertest";
import { web } from "../src/application/web.js";
import {
  addTestUser,
  createManyTestContact,
  createTestContact,
  getTestContact,
  removeTestContact,
  removeTestUser,
} from "./test-utils.js";

describe("POST /api/contacts", () => {
  beforeEach(async () => {
    await addTestUser();
  });

  afterEach(async () => {
    await removeTestContact();
    await removeTestUser;
  });

  it("should create contact", async () => {
    const result = await supertest(web)
      .post("/api/contacts")
      .set("Authorization", "test")
      .send({
        firstName: "test",
        lastName: "tes",
        phone: "083677777722",
        email: "alfian@example.com",
      });

    console.info(result.status);
    console.info(result.body);
  });
});

describe("GET /api/contacts/:contactId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
  });

  afterEach(async () => {
    await removeTestContact();
    await removeTestUser();
  });

  it("should get contact successfully", async () => {
    const contact = await getTestContact();

    const result = await supertest(web)
      .get("/api/contacts/" + contact.id)
      .set("Authorization", "test");

    console.info(result.status);
    console.info(result.body);
  });
});

describe("PUT /api/contacts/:contactId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
  });

  afterEach(async () => {
    await removeTestContact();
    await removeTestUser();
  });

  it("should update contact data successfully", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .put("/api/contacts/" + testContact.id)
      .set("Authorization", "test")
      .send({
        firstName: "ujang",
        lastName: "pekok",
        phone: "083677777744",
        email: "ujang@example.com",
      });

    console.info(testContact.id);

    console.info(result.status);
    console.info(result.body);
  });
});

describe("DELETE /api/contacts/:contactId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
  });

  afterEach(async () => {
    await removeTestContact();
    await removeTestUser();
  });

  it("should success when deleting contact", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .delete("/api/contacts/" + testContact.id)
      .set("Authorization", "test");

    console.info(result.status);
    console.info(result.body);
  });
});

describe("GET /api/contacts", () => {
  beforeEach(async () => {
    await addTestUser();
    await createManyTestContact();
  });

  afterEach(async () => {
    await removeTestContact();
    await removeTestUser();
  });

  it("should search some contact and do filtering", async () => {
    const result = await supertest(web)
      .get("/api/contacts")
      .set("Authorization", "test")
      .query({
        phone: "081234567892",
      });

    console.info(result.status);
    console.info(result.body);
  });
});
