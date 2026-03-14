import dotenv from "dotenv";

dotenv.config();

interface Iconfig {
    port: string;
    nodeEnv: string;
    dbUrl: string;
}

const loadEnvVariables = (): Iconfig => {
    const requiredEnvVars: string[] = ["PORT", "NODE_ENV", "DB_URL"];
    requiredEnvVars.forEach((envVar: string) => {
        if (!process.env[envVar]) {
            throw new Error(`Missing required environment variable: ${envVar}`);
        }
    })
    return {
        port: process.env.PORT as string,
        nodeEnv: process.env.NODE_ENV as string,
        dbUrl: process.env.DB_URL as string,
    }
}

const config: Iconfig = loadEnvVariables();

export default config;