import sequelize from './config/database.js';
import { User } from './models/index.js';
import bcrypt from 'bcryptjs';

async function resetPassword() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    const user = await User.findOne({ where: { email: 'sandy@email.com' } });
    
    if (user) {
      console.log('Found user:', user.name);
      
      const newPassword = 'password';
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      
      await User.update(
        { password: hashedPassword },
        { where: { email: 'sandy@email.com' }, hooks: false }
      );
      
      console.log('Password updated successfully');
      
      const updatedUser = await User.findOne({ where: { email: 'sandy@email.com' } });
      const isValid = await bcrypt.compare('password', updatedUser.password);
      console.log('Password verification:', isValid ? '✓ Success' : '✗ Failed');
    } else {
      console.log('User not found');
    }
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

resetPassword();
