exports.up = function (knex) {
  return knex.schema.createTable('attendance_records', (table) => {
    table.increments('id').primary();
    table.integer('employee_id').unsigned().references('id').inTable('employees').onDelete('CASCADE');
    table.enu('type', ['in', 'out']).notNullable();
    table.timestamp('timestamp').defaultTo(knex.fn.now());
    table.enu('source', ['web', 'mobile', 'biometric']).defaultTo('web');
    table.string('note');
    table.json('geo');
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('attendance_records');
};
