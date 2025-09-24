const knex = require("knex");
const path = require("path");

const db = knex({
  client: "sqlite",
  connection: {
    filename: path.resolve("./database.sqlite") // must match the file you seeded
  },
  useNullAsDefault: true,
});

module.exports = db;
