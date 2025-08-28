"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("./db");
const router = (0, express_1.Router)();
// Crear nota
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const db = yield (0, db_1.openDb)();
        const { title, content } = req.body;
        yield db.run('INSERT INTO notes (title, content) VALUES (?, ?)', [title, content]);
        res.status(201).json({ message: 'Nota creada' });
    }
    catch (err) {
        res.status(500).json({ error: err });
    }
}));
// Obtener todas las notas
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const db = yield (0, db_1.openDb)();
        const notes = yield db.all('SELECT * FROM notes');
        res.json(notes);
    }
    catch (err) {
        res.status(500).json({ error: err });
    }
}));
// Borrar nota por id
router.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const db = yield (0, db_1.openDb)();
        const id = req.params.id;
        yield db.run('DELETE FROM notes WHERE id = ?', [id]);
        res.json({ message: 'Nota eliminada' });
    }
    catch (err) {
        res.status(500).json({ error: err });
    }
}));
exports.default = router;
