const notes = []; // Almacenamiento en memoria

exports.getNotes = (req, res) => {
    // Devuelve las notas ordenadas de más antigua a más reciente
    res.json(notes.sort((a, b) => a.timestamp - b.timestamp));
};

exports.addNote = (req, res) => {
    const { text } = req.body;
    // El middleware 'protect' ya ha añadido 'req.user'
    const adminEmail = req.user.id; 

    if (!text || !adminEmail) {
        return res.status(400).json({ message: 'El texto de la nota y el usuario son requeridos.' });
    }

    const newNote = {
        author: adminEmail,
        text: text,
        timestamp: new Date()
    };
    notes.push(newNote);
    res.status(201).json({ message: 'Nota agregada', note: newNote });
};