import { Server } from "http";
import mongoose from "mongoose";
import app from "./app.js";
import config from "./app/config/config.js";


let server: Server;


const startServer = async () => {
    try {
        await mongoose.connect(config.dbUrl);
        console.log("Database connected");

        server = app.listen(config.port, () => {
            console.log(`Server started on port ${config.port}`);
        });
    } catch (error) {
        console.log(error);
    }
}

startServer();

process.on("unhandledRejection", (error) => {
    console.log("Unhandled Rejection", error);
    if (server) {
        server.close(() => {
            process.exit(1);
        });
    }
    process.exit(1);
});

process.on("uncaughtException", (error) => {
    console.log("Uncaught Exception", error);
    process.exit(1);
});
process.on("SIGTERM", () => {
    console.log("SIGTERM received");
    if (server) {
        server.close(() => {
            console.log("Server closed");
            process.exit(0);
        });
    }
    process.exit(0);
});


