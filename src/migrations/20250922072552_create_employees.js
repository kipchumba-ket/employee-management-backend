exports.up = function (knex) {
  return knex.schema.createTable('employees', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().references('id').inTable('users').onDelete('CASCADE');
    table.string('first_name');
    table.string('last_name');
    table.date('dob');
    table.string('phone');
    table.string('address');
    table.string('department');
    table.string('position');
    table.date('start_date');
    table.decimal('salary', 12, 2);
    table.json('documents');
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('employees');
};
