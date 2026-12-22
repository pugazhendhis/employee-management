/* eslint-disable camelcase */

exports.up = (pgm) => {
  pgm.addColumns('employees', {
    deleted_at: {
      type: 'timestamptz',
      notNull: false,
    },
  });

  pgm.createIndex('employees', 'deleted_at');
};

exports.down = (pgm) => {
  pgm.dropIndex('employees', 'deleted_at');

  pgm.dropColumns('employees', ['deleted_at']);
};