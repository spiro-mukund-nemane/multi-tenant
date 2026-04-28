const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('organisations', [
      {
        id: uuidv4(),
        name: 'Spiro',
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('organisations', {
      name: ['Spiro'],
    });
  },
};
