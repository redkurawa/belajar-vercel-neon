'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  // Fetch tasks dari API
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data = await res.json();
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Gagal memuat tasks. Pastikan database sudah dikonfigurasi.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Handle submit form (create atau update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Title tidak boleh kosong');
      return;
    }

    try {
      if (editingId) {
        // Update task
        const res = await fetch(`/api/tasks/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Failed to update task');
      } else {
        // Create task baru
        const res = await fetch('/api/tasks', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Failed to create task');
      }

      setFormData({ title: '', description: '' });
      setEditingId(null);
      setError('');
      fetchTasks();
    } catch (err) {
      setError('Gagal menyimpan task');
      console.error(err);
    }
  };

  // Handle edit task
  const handleEdit = (task) => {
    setFormData({ title: task.title, description: task.description || '' });
    setEditingId(task.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle delete task
  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus task ini?')) return;

    try {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete task');
      fetchTasks();
    } catch (err) {
      setError('Gagal menghapus task');
      console.error(err);
    }
  };

  // Handle toggle status
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, status: newStatus }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      fetchTasks();
    } catch (err) {
      setError('Gagal mengubah status');
      console.error(err);
    }
  };

  // Handle cancel edit
  const handleCancel = () => {
    setFormData({ title: '', description: '' });
    setEditingId(null);
    setError('');
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>📝 Task Manager</h1>
          <p className={styles.subtitle}>Kelola tasks Anda dengan Neon Database</p>
        </header>

        {error && (
          <div className={styles.error}>
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Form untuk add/edit task */}
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Judul task..."
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={styles.input}
            />
          </div>
          <div className={styles.formGroup}>
            <textarea
              placeholder="Deskripsi (opsional)..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={styles.textarea}
              rows="3"
            />
          </div>
          <div className={styles.formActions}>
            <button type="submit" className={styles.btnPrimary}>
              {editingId ? '✏️ Update Task' : '➕ Tambah Task'}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancel} className={styles.btnSecondary}>
                ❌ Batal
              </button>
            )}
          </div>
        </form>

        {/* List tasks */}
        <div className={styles.taskList}>
          {tasks.length === 0 ? (
            <div className={styles.empty}>
              <p>📭 Belum ada task. Tambahkan task pertama Anda!</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`${styles.taskCard} ${task.status === 'completed' ? styles.completed : ''
                  }`}
              >
                <div className={styles.taskContent}>
                  <div className={styles.taskHeader}>
                    <h3 className={styles.taskTitle}>{task.title}</h3>
                    <span className={`${styles.badge} ${styles[task.status]}`}>
                      {task.status === 'pending' ? '⏳ Pending' : '✅ Completed'}
                    </span>
                  </div>
                  {task.description && (
                    <p className={styles.taskDescription}>{task.description}</p>
                  )}
                  <div className={styles.taskMeta}>
                    <span className={styles.taskDate}>
                      📅 {new Date(task.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
                <div className={styles.taskActions}>
                  <button
                    onClick={() => handleToggleStatus(task)}
                    className={styles.btnToggle}
                    title={task.status === 'pending' ? 'Tandai selesai' : 'Tandai pending'}
                  >
                    {task.status === 'pending' ? '✓' : '↺'}
                  </button>
                  <button
                    onClick={() => handleEdit(task)}
                    className={styles.btnEdit}
                    title="Edit task"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className={styles.btnDelete}
                    title="Hapus task"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className={styles.footer}>
          <p>
            Dibuat dengan ❤️ menggunakan{' '}
            <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">
              Next.js
            </a>{' '}
            dan{' '}
            <a href="https://neon.tech" target="_blank" rel="noopener noreferrer">
              Neon Database
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
