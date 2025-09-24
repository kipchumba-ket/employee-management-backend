const knex = require("../config/db"); // your Knex instance

async function resetSeeds() {
  console.log("Deleting users...");
  await knex("users").del();

  console.log("Re-running seeds...");
  await knex.seed.run();

  console.log("Database reseeded successfully!");
  process.exit(0);
}

resetSeeds().catch(err => {
  console.error(err);
  process.exit(1);
});
