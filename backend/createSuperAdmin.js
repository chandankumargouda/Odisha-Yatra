require("dotenv").config();

const mongoose = require("mongoose");
const superAdminModel = require("./src/models/superAdmin.model");

async function createSuperAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await superAdminModel.findOne({
      email: process.env.EMAIL,
    });

    if (existingAdmin) {
      console.log("Super Admin already exists");
      return;
    }

    await superAdminModel.create({
      fullname: process.env.FULLNAME,
      email: process.env.EMAIL,
      password: process.env.SUPER_ADMIN_PASSWORD,
    });

    console.log("Super Admin created successfully");
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

createSuperAdmin();