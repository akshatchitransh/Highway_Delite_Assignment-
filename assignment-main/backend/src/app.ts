import express, {Request, Response, Express, NextFunction} from "express";
import "dotenv/config";
import experiencRouter from "./routes/experience.route";
import bookingRouter from "./routes/bookings.route";
const app: Express = express();
import cors from "cors";

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.urlencoded({limit: "1Mb"}))
app.use(express.json())

app.use("/", experiencRouter);
app.use("/", bookingRouter);

app.get("/", (_req: Request, res: Response) => {
    return res.send("Hello from akshat assignment!")
})


app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if(err){
        console.log(err);
        return res.status(500).json({ message: "Something went wrong" });
    }
    next();
})



export default app;