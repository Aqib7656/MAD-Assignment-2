const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

console.log('--- DB Config ---');
console.log('User:', process.env.DB_USER);
console.log('DB:', process.env.DB_NAME);
console.log('Host:', process.env.DB_HOST);
console.log('Port:', process.env.DB_PORT);
console.log('Password set:', process.env.DB_PASSWORD ? 'Yes (Length: ' + process.env.DB_PASSWORD.length + ')' : 'No');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function test() {
  try {
    console.log('\nAttempting to connect...');
    const res = await pool.query('SELECT NOW()');
    console.log('✅ Connection Successful! Server time:', res.rows[0].now);
    
    console.log('Checking tables...');
    const tableRes = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
    console.log('Tables found:', tableRes.rows.map(r => r.table_name).join(', '));
    
    process.exit(0);
  } catch (err) {
    console.error('\n❌ Connection Error:');
    console.error(err.message);
    process.exit(1);
  }
}

test();
