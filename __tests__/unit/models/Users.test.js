import { describe, jest } from "@jest/globals";
import db from "../../../db/connect.js";
import User from "../../../models/Users.js";



describe("User", () => {
    beforeEach(() => jest.clearAllMocks());
    afterAll(() => jest.resetAllMocks());

    describe("getAll", () => {
        it("resolves with all users on successful db query", async () => {

            //create mock data
            const mockUsers = [
                { user_id: 1, username: "user1", password: "password1"},
                { user_id: 2, username: "user2", password: "password2"},
                { user_id: 3, username: "user3", password: "password3"}
            ]

            //intercept db query calls and pass back mock data
            jest.spyOn(db, "query").mockResolvedValueOnce({rows: mockUsers})
            const users = await User.getAll() 

            //check the data is still the same
            expect(users).toHaveLength(3);
            expect(users[0]).toHaveProperty("user_id");
            expect(users[0].username).toBe("user1");
            //check the SQL statement run is correct
            expect(db.query).toHaveBeenCalledWith("SELECT * FROM users;");
        })

        it("should throw an error when no users are found", async () => {
            jest.spyOn(db, "query").mockResolvedValueOnce({rows: []});
            await expect(User.getAll()).rejects.toThrow("No users available");
        })
    })

    describe("getByName", () =>{
        it("resolves with name of user on successful db query", async () =>{
            const mockUser = {user_id:1,username:"test",password:"password"}
            jest.spyOn(db, "query").mockResolvedValueOnce({rows: [mockUser]})
            const user = await User.getByName("test")

            expect(user).toHaveProperty("user_id");
            expect(user.username).toBe("test");

            expect(db.query).toHaveBeenCalledWith("SELECT * FROM users WHERE LOWER(username) = LOWER($1);",["test"]);
        })

        it("should throw an error when no users are found", async () => {
            jest.spyOn(db, "query").mockResolvedValueOnce({rows: []});
            await expect(User.getByName("haha")).rejects.toThrow("This user doesn't exist");
        })
    })

    describe("create", ()=>{
        it("should create a user on successful db query", async () => {
            const userData = { user_id:1,username:"haha", password: "99" };
            jest.spyOn(db, 'query').mockResolvedValueOnce({ rows: [{ ...userData, user_id: 1 }] });

            const result = await User.create(userData)

            expect(result).toBeInstanceOf(User);
            expect(result).toHaveProperty('user_id', 1);
            expect(result).toHaveProperty('username', 'haha');
            expect(result).toHaveProperty('password', "99");
            expect(db.query).toHaveBeenCalledWith(
        "INSERT INTO users(username, password) VALUES($1, $2) RETURNING *;",
        [userData.username, userData.password]
      );
    })

})})