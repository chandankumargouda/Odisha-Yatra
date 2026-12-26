const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const morgan=require("morgan")

const app = express()
app.use(morgan("dev"))
app.use(express.json())
app.use(cookieParser())

const allowedOrigins = (
    process.env.FRONTEND_URL || "http://localhost:5173"
)
    .split(",")
    .map(origin => origin.trim());

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));


/* require all the routes here */
const authRouter = require("./src/routes/auth.routes")
const superAdminRoutes = require("./src/routes/superAdmin.routes");
const destinationRoutes = require("./src/routes/destination.routes");
const favoriteRoutes = require("./src/routes/favorite.routes");
const imagekitRoutes = require("./src/routes/imagekit.routes");

/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/super-admin", superAdminRoutes);
app.use("/api/destinations", destinationRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/imagekit", imagekitRoutes);


module.exports = app
