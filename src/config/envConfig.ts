import dotenv from "dotenv"

dotenv.config()

interface Config {
    DB_URL:string,
    PORT:number,
    EMAIL:string,
    PASS:string,
    Rounds:number,
    JWT_SECRET_KEY:string
}

const config:Config={
    PORT:Number(process.env.PORT) || 3000,
    DB_URL:process.env.MONGO_URL || "",
    EMAIL:process.env.PRIMARY_EMAIL || "",
    PASS:process.env.EMAIL_PASS || "",
    Rounds:Number(process.env.SALT_ROUNDS) || 10,
    JWT_SECRET_KEY:process.env.JWT_SECRET_KEY || "final_test_secret_key"
}

export default config