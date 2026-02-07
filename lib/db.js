import { neon } from '@neondatabase/serverless';

// Fungsi untuk mendapatkan koneksi database
export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      'DATABASE_URL tidak ditemukan! Pastikan file .env.local sudah dibuat dan berisi DATABASE_URL.'
    );
  }

  const sql = neon(process.env.DATABASE_URL);
  return sql;
}

// Helper function untuk query
export async function query(sql, params = []) {
  const db = getDb();
  try {
    const result = await db(sql, params);
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}
