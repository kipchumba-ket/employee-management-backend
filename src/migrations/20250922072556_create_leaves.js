exports.up = function (knex) {
  return knex.schema.createTable('leaves', (table) => {
    table.increments('id').primary();
    table.integer('employee_id').unsigned().references('id').inTable('employees').onDelete('CASCADE');
    table.string('type');
    table.date('start_date');
    table.date('end_date');
    table.integer('days');
    table.enu('status', ['pending', 'approved', 'rejected']).defaultTo('pending');
    table.integer('approver_id').unsigned().references('id').inTable('users');
    table.text('reason');
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('leaves');
};
