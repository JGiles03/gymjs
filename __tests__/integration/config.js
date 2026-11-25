import { Pool } from "pg";
import fs from "fs";
import "dotenv/config";
import { dirname } from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const resetSQL = fs.readFileSync(__dirname + "/reset.sql").toString();

const resetTestDB = async () => {
    try {
        const db = new Pool({
            connectionString: process.env.DB_TEST_URL
        })
        await db.query(resetSQL)
        await db.end()

        //console.log("Test DB reset sucessfully");
    } catch(err) {
        console.log("Could not reset Test DB:", err);
        throw err
    }
}

export { resetTestDB };