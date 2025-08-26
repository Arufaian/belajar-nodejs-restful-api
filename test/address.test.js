import supertest from "supertest";
import {
  addTestUser,
  createTestAddress,
  createTestContact,
  getTestAddress,
  getTestContact,
  removeAllTestAddresses,
  removeTestContact,
  removeTestUser,
} from "./test-utils.js";
import { web } from "../src/application/web.js";

describe("POST /api/contacts/:contactId/addresses", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
  });

  afterEach(async () => {
    await removeAllTestAddresses();
    await removeTestContact();
    await removeTestUser();
  });

  it("should create address", async () => {
    const testContact = await getTestContact();

    const result = await supertest(web)
      .post("/api/contacts/" + testContact.id + "/addresses")
      .set("Authorization", "test")
      .send({
        street: "jalan-jalan kesana",
        city: "tangerang",
        province: "banten",
        country: "wakanda",
        postalCode: "15137",
      });

    console.info(result.status);
    console.info(result.body);
  });
});

describe("GET /api/contacts/:contactId/addresses/:addressId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
    await createTestAddress();
  });

  afterEach(async () => {
    await removeAllTestAddresses();
    await removeTestContact();
    await removeTestUser();
  });

  it("should success", async () => {
    const address = await getTestAddress();
    const contact = await getTestContact();

    console.info(contact.id);
    console.info(address.id);

    const result = await supertest(web)
      .get("/api/contacts/" + contact.id + "/addresses/" + address.id)
      .set("Authorization", "test");

    console.info(result.status);
    console.info(result.body);
  });
});

describe("PUT /api/contacts/:contactId/addresses/:addressId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
    await createTestAddress();
  });

  afterEach(async () => {
    await removeAllTestAddresses();
    await removeTestContact();
    await removeTestUser();
  });

  it("should sucess updating address", async () => {
    const address = await getTestAddress();
    const contact = await getTestContact();

    console.info(address);

    const result = await supertest(web)
      .put("/api/contacts/" + contact.id + "/addresses/" + address.id)
      .set("Authorization", "test")
      .send({
        street: "jalan amd raya",
        city: "bandung",
        province: "jawa barat",
        country: "indonesia",
        postalCode: "40286",
      });

    console.info(result.status);
    console.info(result.body);
  });

  it("should fail updating address with invalid data", async () => {
    const address = await getTestAddress();
    const contact = await getTestContact();

    console.info(address);

    const result = await supertest(web)
      .put("/api/contacts/" + contact.id + "/addresses/" + address.id)
      .set("Authorization", "test")
      .send({
        street: "",
        city: "bandung",
        province: "",
        country: "",
        postalCode: "",
      });

    console.info(result.status);
    console.info(result.body);

    expect(result.status).toBe(400);
  });

  it("should fail updating address when contactId is invalid", async () => {
    const address = await getTestAddress();
    const contact = await getTestContact();

    console.info(address);

    const result = await supertest(web)
      .put("/api/contacts/" + 200 + "/addresses/" + address.id)
      .set("Authorization", "test")
      .send({
        street: "jalan amd raya",
        city: "bandung",
        province: "jawa barat",
        country: "indonesia",
        postalCode: "40286",
      });

    console.info(result.status);
    console.info(result.body);

    expect(result.status).toBe(404);
  });

  it("should fail updating address when addressId is invalid", async () => {
    const address = await getTestAddress();
    const contact = await getTestContact();

    console.info(address);

    const result = await supertest(web)
      .put("/api/contacts/" + contact.id + "/addresses/" + 200)
      .set("Authorization", "test")
      .send({
        street: "jalan amd raya",
        city: "bandung",
        province: "jawa barat",
        country: "indonesia",
        postalCode: "40286",
      });

    console.info(result.status);
    console.info(result.body);

    expect(result.status).toBe(404);
    expect(result.body.errors).toBeDefined();
  });
});

describe("DELETE /api/contacts/:contactId/addresses/:addressId", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
    await createTestAddress();
  });

  afterEach(async () => {
    await removeAllTestAddresses();
    await removeTestContact();
    await removeTestUser();
  });

  it("should success deleting address", async () => {
    let address = await getTestAddress();
    const contact = await getTestContact();

    const result = await supertest(web)
      .delete("/api/contacts/" + contact.id + "/addresses/" + address.id)
      .set("Authorization", "test");

    expect(result.status).toBe(200);

    address = await getTestAddress();
    expect(address).toBeNull();
  });
});

describe("GET /api/contacts/:contactId/addresses", () => {
  beforeEach(async () => {
    await addTestUser();
    await createTestContact();
    await createTestAddress();
  });

  afterEach(async () => {
    await removeAllTestAddresses();
    await removeTestContact();
    await removeTestUser();
  });

  it("should success", async () => {
    const contact = await getTestContact();

    const result = await supertest(web)
      .get("/api/contacts/" + contact.id + "/addresses")
      .set("Authorization", "test");

    console.info(result.status);
    console.info(result.body);

    expect(result.status).toBe(200);
  });

  it("should error", async () => {
    const contact = await getTestContact();

    const result = await supertest(web)
      .get("/api/contacts/" + (contact.id + 1) + "/addresses")
      .set("Authorization", "test");

    console.info(result.status);
    console.info(result.body);

    expect(result.status).toBe(404);
  });
});
