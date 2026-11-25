import User from "../models/Users.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function index(req, res) {
    try{
        const users = await User.getAll();
        res.status(200).send(users);
    } catch(err){
        res.status(500).send({error: err.message})
    }
}

async function getByName(req, res) {
    try{
        const name = req.params.name;
        const user = await User.getByName(name);
        res.status(200).send(user);
    } catch(err) {
        res.status(404).send({error: err.message})
    }
}

async function login(req, res) {
    try{
        const data = req.body;

        if(!data.username || !data.password){
            res.status(400).send({error: "Missing username or password"});
        }

        const user = await User.getByName(data.username);

        const match = await bcrypt.compare(data.password, user.password)
        if(!match) {
            res.status(401).send({error: "The password is incorrect"});
        }

        const payload = { user_id: user.user_id }
        const sendToken = (err, token) => {
            if(err){ throw new Error(`Error generating token: ${err}`)};
            res.status(200).send({
                success: true,
                token: token,
            })
        }

        jwt.sign(payload, process.env.SECRET_TOKEN, {expiresIn: 7200 }, sendToken);
    } catch(err) {
        res.status(404).send({error: err.message})
    }
}

async function register(req, res) {
    try{
        const data = req.body;

        if(!data.username || !data.password){
            res.status(400).send({error: "Missing username or password"});
        }

        try{
            await User.getByName(data.username);
            res.status(401).send({error: "Username already taken"});
        } catch {
            const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_SALT_ROUNDS));
            data["password"] = await bcrypt.hash(data.password, salt);

            const new_user = await User.create(data);
            res.status(201).send(new_user);
        }
        
    } catch(err) {
        res.status(401).send({error: err.message})
    }
}

export default { index, getByName, login, register };