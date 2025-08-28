import { Router } from 'express';
import { openDb } from './db';

const router = Router();

// Crear nota
router.post('/', async (req, res) => {
    try {
        const db = await openDb();
        const { title, content } = req.body;
        await db.run('INSERT INTO notes (title, content) VALUES (?, ?)', [title, content]);
        res.status(201).json({ message: 'Nota creada' });
    } catch (err) {
        res.status(500).json({ error: err });
    }
});

// Obtener todas las notas
router.get('/', async (req, res) => {
    try {
        const db = await openDb();
        const notes = await db.all('SELECT * FROM notes');
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err });
    }
});

// Borrar nota por id
router.delete('/:id', async (req, res) => {
    try {
        const db = await openDb();
        const id = req.params.id;
        await db.run('DELETE FROM notes WHERE id = ?', [id]);
        res.json({ message: 'Nota eliminada' });
    } catch (err) {
        res.status(500).json({ error: err });
    }
});

export default router;
