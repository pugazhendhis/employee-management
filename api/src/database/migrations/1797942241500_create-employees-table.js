/* eslint-disable camelcase */

exports.shorthands = undefined;

exports.up = (pgm) => {
  pgm.createExtension('pgcrypto', {
    ifNotExists: true,
  });

  pgm.createType('employee_status', [
  'ACTIVE',
  'INACTIVE',
  'SUSPENDED',
]);

  pgm.createTable('employees', {
    id: {
      type: 'uuid',
      primaryKey: true,
      default: pgm.func('gen_random_uuid()'),
    },

    first_name: {
      type: 'varchar(100)',
      notNull: true,
    },

    last_name: {
      type: 'varchar(100)',
      notNull: true,
    },

    email: {
      type: 'varchar(255)',
      notNull: true,
    },

    phone: {
      type: 'varchar(20)',
    },

    status: {
  type: 'employee_status',
  notNull: true,
  default: 'ACTIVE',
},

    created_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP'),
    },

    updated_at: {
      type: 'timestamptz',
      notNull: true,
      default: pgm.func('CURRENT_TIMESTAMP'),
    },
  });

  pgm.createIndex('employees', 'email', {
    unique: true,
    name: 'idx_employees_email',
  });

  pgm.createIndex('employees', 'status', {
    name: 'idx_employees_status',
  });
};

exports.down = (pgm) => {
  pgm.dropTable('employees');
  pgm.dropType('employee_status');
};