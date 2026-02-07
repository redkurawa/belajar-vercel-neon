-- Database Schema untuk Task Manager App
-- Jalankan SQL ini di Neon SQL Editor

-- Membuat tabel tasks
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Membuat index untuk query yang lebih cepat
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);

-- Insert sample data (opsional - untuk testing)
INSERT INTO tasks (title, description, status) VALUES
  ('Setup Neon Database', 'Konfigurasi database dan buat schema', 'completed'),
  ('Build Next.js App', 'Buat aplikasi dengan Next.js dan Neon', 'pending'),
  ('Deploy to Vercel', 'Deploy aplikasi ke production', 'pending')
ON CONFLICT DO NOTHING;
