import express, { type Request, type Response } from "express";

const app = express();




app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the Tour Management System API",
    });
});

export default app;