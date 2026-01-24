import sequelize from './config/database.js';
import { User, Campaign, Comment, Reaction } from './models/index.js';

async function syncDatabase() {
  try {
    console.log('Syncing database...\n');
    
    await sequelize.authenticate();
    console.log('✓ Database connected');
    
    await sequelize.sync({ alter: true });
    console.log('✓ Database models synchronized');
    
    console.log('\n✓ Database sync completed successfully');
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('✗ Database sync failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

syncDatabase();
