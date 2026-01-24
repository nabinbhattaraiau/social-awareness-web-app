import sequelize from './config/database.js';
import { User } from './models/index.js';

async function createTestUser() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    const email = 'nabinb073@gmail.com';
    const password = '000000';
    const name = 'Nabin Bhattarai';

    // Check if user exists
    let user = await User.findOne({ where: { email } });

    if (user) {
      console.log(`User ${email} already exists. Updating password...`);
      user.password = password; // The User model will hash this via the beforeCreate hook
      await user.save();
      console.log('✓ Password updated successfully');
    } else {
      console.log(`Creating new user: ${email}`);
      user = await User.create({
        name,
        email,
        password, // Will be hashed automatically
        role: 'user'
      });
      console.log('✓ User created successfully');
    }

    console.log('\nUser Details:');
    console.log('  Email:', user.email);
    console.log('  Name:', user.name);
    console.log('  Role:', user.role);
    console.log('  ID:', user.id);

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createTestUser();
