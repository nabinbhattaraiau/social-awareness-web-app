import sequelize from './config/database.js';

async function testConnection() {
  try {
    console.log('Testing database connection...\n');
    
    await sequelize.authenticate();
    console.log('✓ Database connection established successfully');
    
    const [results] = await sequelize.query('SELECT DATABASE() as db, VERSION() as version');
    console.log('\nDatabase Info:');
    console.log('  Database:', results[0].db);
    console.log('  MySQL Version:', results[0].version);
    
    const [tables] = await sequelize.query('SHOW TABLES');
    console.log('\nTables in database:');
    tables.forEach(table => {
      console.log('  -', Object.values(table)[0]);
    });
    
    await sequelize.close();
    console.log('\n✓ Connection test completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('✗ Database connection failed:', error.message);
    console.error('\nError details:', error);
    process.exit(1);
  }
}

testConnection();
