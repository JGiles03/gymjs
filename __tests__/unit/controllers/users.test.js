import { jest } from "@jest/globals";
import usersController from "../../../controllers/users.js";
import User from "../../../models/Users.js";
import users from "../../../controllers/users.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const mockSend = jest.fn();
const mockJson = jest.fn();
const mockEnd = jest.fn();

const mockStatus = jest.fn(() => ({
  send: mockSend,
  json: mockJson,
  end: mockEnd,
}));

const mockRes = { status: mockStatus };

describe("Users controller", () => {
  beforeEach(() => jest.clearAllMocks());
  afterAll(() => jest.resetAllMocks());

  describe("index", () => {
    it("should return users with a status code of 200 if successfull", async () => {
      const testUsers = ["u1", "u2"];
      jest.spyOn(User, "getAll").mockResolvedValue(testUsers);

      await usersController.index(null, mockRes);

      expect(User.getAll).toHaveBeenCalledTimes(1);
      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockSend).toHaveBeenCalledWith(testUsers);
    });
    it("should return an error upon failure", async () => {
      jest.spyOn(User, "getAll").mockRejectedValue(new Error("E"));

      await usersController.index(null, mockRes);

      expect(User.getAll).toHaveBeenCalledTimes(1);
      expect(mockStatus).toHaveBeenCalledWith(500);
      expect(mockSend).toHaveBeenCalledWith({ error: "E" });
    });
  });

  describe("getByName", () => {
    let testUser, mockReq;

    beforeEach(() => {
      testUser = { id: 1, username: "Test goat", password: "password" };
      mockReq = { params: { id: 1 } };
    });

    it("should return with a goat with status 200", async () => {
      jest.spyOn(User, "getByName").mockResolvedValue(testUser);

      await usersController.getByName(mockReq, mockRes);

      expect(User.getByName).toHaveBeenCalledTimes(1);
      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockSend).toHaveBeenCalledWith(testUser);
    });

    it("should return an error upon failure", async () => {
      jest.spyOn(User, "getByName").mockRejectedValue(new Error("E"));

      await usersController.getByName(mockReq, mockRes);

      expect(User.getByName).toHaveBeenCalledTimes(1);
      expect(mockStatus).toHaveBeenCalledWith(404);
      expect(mockSend).toHaveBeenCalledWith({ error: "E" });
    });
  });

  describe("login", () => {
    let testUser, mockReq;

    beforeEach(() => {
      testUser = { id: 1, username: "Test goat", password: "password" };
      mockReq = { body: {} };
    });

    it("should return 400 if the password or username is missing", async () => {
      mockReq.body = { username: null, password: null };

      await usersController.login(mockReq, mockRes);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockSend).toHaveBeenCalledWith({
        error: "Missing username or password",
      });
    });

    it("returns a 401 with incorrect password", async () => {
      mockReq.body = {
        username: "Test goat",
        password: "ahah",
      };

      jest.spyOn(User, "getByName").mockResolvedValue(testUser);
      jest.spyOn(bcrypt, "compare").mockResolvedValue(false);

      await usersController.login(mockReq, mockRes);

      expect(User.getByName).toHaveBeenCalledWith("Test goat");
      expect(bcrypt.compare).toHaveBeenCalledWith("ahah", testUser.password);

      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockSend).toHaveBeenCalledWith({
        error: "The password is incorrect",
      });
    });

    it("returns a 200 if the password is correct", async () => {
      mockReq.body = {
        username: "Test goat",
        password: "password",
      };

      jest.spyOn(User, "getByName").mockResolvedValue(testUser);
      jest.spyOn(bcrypt, "compare").mockResolvedValue(true);
      jest
        .spyOn(jwt, "sign")
        .mockImplementation((payload, secret, options, callback) => {
          callback(null, "fake-token");
        });

      await usersController.login(mockReq, mockRes);

      expect(User.getByName).toHaveBeenCalledWith("Test goat");
      expect(bcrypt.compare).toHaveBeenCalledWith(
        "password",
        testUser.password,
      );

      expect(mockStatus).toHaveBeenCalledWith(200);
      expect(mockSend).toHaveBeenCalledWith({
        success: true,
        token: "fake-token",
      });
    });
  });

  describe("register", () => {
    let testUser, mockReq;

    beforeEach(() => {
      testUser = { id: 1, username: "Test goat", password: "password" };
      mockReq = { body: {} };
    });

    it("should return 400 if the password or username is missing", async () => {
      mockReq.body = { username: null, password: null };

      await usersController.login(mockReq, mockRes);

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockSend).toHaveBeenCalledWith({
        error: "Missing username or password",
      });
    });

    it("returns 401 if username is taken", async () => {
      mockReq.body = {
        username: "Test goat",
        password: "ahah",
      };

      jest.spyOn(User, "getByName").mockResolvedValue(testUser);

      await usersController.register(mockReq, mockRes);

      expect(User.getByName).toHaveBeenCalledWith("Test goat");
      expect(mockStatus).toHaveBeenCalledWith(401);
      expect(mockSend).toHaveBeenCalledWith({
        error: "Username already taken",
      });
    });

    it("creates user if name is available returns 200", async ()=> {
        mockReq.body = {
        username: "Test goat",
        password: "ahah",
      };

      jest.spyOn(User, "getByName").mockRejectedValue(new Error())
      jest.spyOn(User, "create").mockResolvedValue(testUser)

      await usersController.register(mockReq,mockRes)

      expect(User.create).toHaveBeenCalledTimes(1)
      expect(mockStatus).toHaveBeenCalledWith(201)
      expect(mockSend).toHaveBeenCalledWith(testUser)


    })
  });

});