const { QueryTypes } = require('sequelize');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // Find organisation IDs
    const [spiroOrg] = await queryInterface.sequelize.query(
      `SELECT id FROM organisations WHERE name = 'Spiro' LIMIT 1;`,
      { type: QueryTypes.SELECT }
    );

    const adminPassword = await bcrypt.hash('Admin@123', 10);
    const userPassword = await bcrypt.hash('User@123', 10);

    await queryInterface.bulkInsert('users', [
      {
        id: uuidv4(),
        fullName: 'Admin',
        email: 'admin@spiro.com',
        password: adminPassword,
        role: 'admin',
        organisationId: spiroOrg.id,
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
      {
        id: uuidv4(),
        fullName: 'User',
        email: 'user@public.com',
        password: userPassword,
        role: 'user',
        isActive: true,
        createdAt: now,
        updatedAt: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', {
      email: ['admin@spiro.com', 'user@public.com'],
    });
  },
};
