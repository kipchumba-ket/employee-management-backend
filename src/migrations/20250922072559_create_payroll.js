exports.up = function (knex) {
  return knex.schema.createTable('payroll_runs', (table) => {
    table.increments('id').primary();
    table.date('period_start');
    table.date('period_end');
    table.enu('status', ['draft', 'processing', 'completed']).defaultTo('draft');
    table.decimal('total_amount', 14, 2).defaultTo(0);
    table.timestamps(true, true);
  })
  .createTable('payslips', (table) => {
    table.increments('id').primary();
    table.integer('payroll_run_id').unsigned().references('id').inTable('payroll_runs').onDelete('CASCADE');
    table.integer('employee_id').unsigned().references('id').inTable('employees').onDelete('CASCADE');
    table.decimal('gross_pay', 12, 2);
    table.json('deductions');
    table.decimal('net_pay', 12, 2);
    table.string('pdf_url');
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable('payslips').dropTable('payroll_runs');
};
