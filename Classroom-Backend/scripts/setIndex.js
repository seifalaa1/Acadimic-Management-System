// scripts/setupIndexes.js

const mongoose = require("mongoose");
require("dotenv").config();

const User = require("../Models/users");

const setupIndexes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const indexes = await User.collection.indexes();

    const codeIndex = indexes.find(index => index.name === "code_1");

    if (codeIndex) {
      console.log("⚠️ Found unique index on 'code', dropping it...");
      await User.collection.dropIndex("code_1");
    }

    console.log("✅ Creating partial unique index on 'code' where code is a string...");
    await User.collection.createIndex(
      { code: 1 },
      {
        unique: true,
        partialFilterExpression: { code: { $type: "string" } }
      }
    );

    console.log("Index setup complete");
    process.exit(0);
  } catch (err) {
    console.error("Error setting up indexes:", err);
    process.exit(1);
  }
};

setupIndexes();
