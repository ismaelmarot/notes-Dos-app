import express from 'express';
import cors from 'cors';
import notesRoutes from './notes.routes';
import { openDb } from './db';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use('/api/notes', notesRoutes);

// Inicializar base de datos si no existe
async function initDb() {
    const db = await openDb();
    await db.run(`
        CREATE TABLE IF NOT EXISTS notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        content TEXT
        )
    `);
}

initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
});
