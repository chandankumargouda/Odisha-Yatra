require("dotenv").config();

const connectToDB = require("./src/config/database");

connectToDB();
const app = require("./app");

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
