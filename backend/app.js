const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const morgan=require("morgan")

const app = express()
app.use(morgan("dev"))
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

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