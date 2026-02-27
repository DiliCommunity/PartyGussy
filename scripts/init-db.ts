/**
 * Script to initialize database
 * Run: npx tsx scripts/init-db.ts
 */

import { initDatabase } from '../lib/db';

async function main() {
  try {
    console.log('Initializing database...');
    await initDatabase();
    console.log('✅ Database initialized successfully!');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
}

main();

