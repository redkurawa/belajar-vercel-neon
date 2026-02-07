import { getDb } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET - Ambil semua tasks
export async function GET() {
    try {
        const sql = getDb();
        const tasks = await sql`
      SELECT * FROM tasks 
      ORDER BY created_at DESC
    `;

        return NextResponse.json(tasks);
    } catch (error) {
        console.error('Error fetching tasks:', error);
        return NextResponse.json(
            { error: 'Failed to fetch tasks' },
            { status: 500 }
        );
    }
}

// POST - Buat task baru
export async function POST(request) {
    try {
        const body = await request.json();
        const { title, description } = body;

        if (!title || title.trim() === '') {
            return NextResponse.json(
                { error: 'Title is required' },
                { status: 400 }
            );
        }

        const sql = getDb();
        const result = await sql`
      INSERT INTO tasks (title, description, status)
      VALUES (${title}, ${description || ''}, 'pending')
      RETURNING *
    `;

        return NextResponse.json(result[0], { status: 201 });
    } catch (error) {
        console.error('Error creating task:', error);
        return NextResponse.json(
            { error: 'Failed to create task' },
            { status: 500 }
        );
    }
}
