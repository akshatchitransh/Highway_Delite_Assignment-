import app from "./app";
import { connectDB } from "./db/db";

const PORT: string | number = process.env.PORT || 8080;

app.listen(PORT, async () => {
    try {
        await connectDB();
        console.log(`Server is running on ${PORT}`);
    } catch (error) {
        console.log("Database connection error!")
        process.exit(1);
    }
    
});