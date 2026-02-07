import { getDb } from '@/lib/db';
import { NextResponse } from 'next/server';

// PUT - Update task
export async function PUT(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { title, description, status } = body;

        if (!title || title.trim() === '') {
            return NextResponse.json(
                { error: 'Title is required' },
                { status: 400 }
            );
        }

        if (status && !['pending', 'completed'].includes(status)) {
            return NextResponse.json(
                { error: 'Invalid status. Must be "pending" or "completed"' },
                { status: 400 }
            );
        }

        const sql = getDb();
        const result = await sql`
      UPDATE tasks 
      SET 
        title = ${title},
        description = ${description || ''},
        status = ${status || 'pending'},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `;

        if (result.length === 0) {
            return NextResponse.json(
                { error: 'Task not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(result[0]);
    } catch (error) {
        console.error('Error updating task:', error);
        return NextResponse.json(
            { error: 'Failed to update task' },
            { status: 500 }
        );
    }
}

// DELETE - Hapus task
export async function DELETE(request, { params }) {
    try {
        const { id } = await params;

        const sql = getDb();
        const result = await sql`
      DELETE FROM tasks 
      WHERE id = ${id}
      RETURNING *
    `;

        if (result.length === 0) {
            return NextResponse.json(
                { error: 'Task not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error('Error deleting task:', error);
        return NextResponse.json(
            { error: 'Failed to delete task' },
            { status: 500 }
        );
    }
}
