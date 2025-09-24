const bcrypt = require("bcrypt");

exports.seed = async function (knex) {
  // Clear existing users
  await knex("users").del();

  // Hash passwords
  const adminPassword = await bcrypt.hash("admin123", 12);
  const employeePassword = await bcrypt.hash("employee123", 12);

  // Insert default users
  await knex("users").insert([
    {
      id: 1,
      email: "admin@test.com",
      password_hash: adminPassword,
      role: "admin",
      is_active: true,
      created_at: new Date(),
      updated_at: new Date(),
    },
    {
      id: 2,
      email: "employee@test.com",
      password_hash: employeePassword,
      role: "employee",
      is_active: true,
      created_at: new Date(),
      updated_at: new Date(),
    },
  ]);

  console.log("✅ Seeded default admin and employee");
};
