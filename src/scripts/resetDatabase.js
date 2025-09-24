const knex = require("../config/db"); // your Knex instance

async function resetDatabase() {
  try {
    console.log("🔹 Deleting seeded data...");

    // Add all tables you want to clear
    const tablesToClear = ["users"]; // add more tables if needed, e.g., "roles"
    for (const table of tablesToClear) {
      await knex(table).del();
      console.log(`  Cleared table: ${table}`);
    }

    console.log("🔹 Re-running all seeds...");
    await knex.seed.run();

    console.log("✅ Database reset complete!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error resetting database:", err);
    process.exit(1);
  }
}

resetDatabase();
