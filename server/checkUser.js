import sequelize from './config/database.js';
import { User } from './models/index.js';
import bcrypt from 'bcryptjs';

async function checkUser() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    const user = await User.findOne({ where: { email: 'sandy@email.com' } });
    
    if (user) {
      console.log('User found:', {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        passwordHash: user.password
      });
      
      const testPassword = 'password';
      const directCompare = await bcrypt.compare(testPassword, user.password);
      console.log('\nDirect bcrypt.compare result:', directCompare);
      
      const modelCompare = await user.comparePassword(testPassword);
      console.log('Model comparePassword result:', modelCompare);
      
      console.log('\nCreating new hash for "password":');
      const newHash = await bcrypt.hash('password', 10);
      console.log('New hash:', newHash);
      const newCompare = await bcrypt.compare('password', newHash);
      console.log('New hash comparison:', newCompare);
    } else {
      console.log('User NOT found with email: sandy@email.com');
      console.log('\nAll users in database:');
      const allUsers = await User.findAll({ attributes: ['id', 'name', 'email', 'role'] });
      console.log(allUsers.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role })));
    }
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

checkUser();
