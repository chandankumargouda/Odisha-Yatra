
require("dotenv").config();

const connectToDB = require("./src/config/database");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectToDB();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error);
        process.exit(1);
    }
};

startServer();
