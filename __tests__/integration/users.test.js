import request from "supertest";
import app from "../../app.js";
import { resetTestDB } from "./config.js";

describe("users endpoint tests", () => {
    let api

    beforeEach(async () => {
        await resetTestDB();
    })

    beforeAll(() => {
        api = app.listen(4321, () => {
            //console.log("Test server is running on port 4321");
        })
    })

    afterAll((done) => {
        //console.log("Test server closed");
        api.close(done);
    })

    describe("GET /users", () => {
        it("returns all users in db with status 200", async () => {
            const response = await request(api).get("/users");
          
            expect(response.statusCode).toBe(200);
            expect(response.body.length).toBe(3);
        })
    })

    describe("GET /users/:name", () => {
        it("should return a specific user by name", async () => {
            const response = await request(api).get("/users/test1")

            expect(response.statusCode).toBe(200)
            expect(response.body).toHaveProperty("username", "test1")
            expect(response.body).toHaveProperty("user_id")
            expect(response.body).toHaveProperty("password")
        })
        it("should return a 404 if user is not found", async () => {
            const nonExistentUsername = "fakeUser";
            const response = await request(api).get(`/users/${nonExistentUsername}`);

            expect(response.status).toBe(404);
            expect(response.body.error).toBe("This user doesn't exist")
        })
    })

    describe("POST /users/register", () => {
        it("should allow a new user to register a username and password", async () => {
            const user = {username: "test4", password: "password4"}
            const response = await request(api).post("/users/register").send(user)

            expect(response.statusCode).toBe(201)
            expect(response.body).toHaveProperty("user_id")
            expect(response.body).toHaveProperty("username", "test4")
            expect(response.body).toHaveProperty("password")
        })
        it("should prevent duplicate usernames", async () => {
             const user = {username: "test1", password: "password1"}
             const response = await request(api).post("/users/register").send(user)

             expect(response.statusCode).toBe(401)
             expect(response.body.error).toBe("Username already taken")
        })
        it("should throw error if username or password missing", async () => {
            const user = { password: "password4"}
            const response = await request(api).post("/users/register").send(user)

            expect(response.statusCode).toBe(400)
            expect(response.body.error).toBe("Missing username or password")
        })
    })


    describe("POST /users/login", () => {
        it("should allow a correct user to login and return status 200 with a jwt", async () => {
            const user = {username: "test4", password: "password4"}
            await request(api).post("/users/register").send(user)

            const response = await request(api).post("/users/login").send(user);

            expect(response.statusCode).toBe(200)
            expect(response.body).toHaveProperty("success", true)
            expect(response.body).toHaveProperty("token")
        })
        it("should throw error if username or password missing", async () => {
            const user = { password: "password4"}
            const response = await request(api).post("/users/login").send(user)

            expect(response.statusCode).toBe(400)
            expect(response.body.error).toBe("Missing username or password")
        })
        it("should throw 401 if wrong password", async () => {
            //users already stored in db have unhashed passwords so fail login tests
             const user = {username: "test1", password: "password1"}
             const response = await request(api).post("/users/login").send(user)

             expect(response.statusCode).toBe(401)
             expect(response.body.error).toBe("The password is incorrect")
        })
        it("should throw 404 if username isn't in db", async () => {
             const user = {username: "test5", password: "password5"}
             const response = await request(api).post("/users/login").send(user)

             expect(response.statusCode).toBe(404)
             expect(response.body.error).toBe("This user doesn't exist")
        })
    })
})