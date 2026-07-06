const db = require('../config/db');

exports.addPatient = (req, res) => {
    const { name, age, gender, disease } = req.body;

    const sql = "INSERT INTO patients (name, age, gender, disease) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, age, gender, disease], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Patient added");
    });
};

exports.getPatients = (req, res) => {
    db.query("SELECT * FROM patients", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

// ✅ THIS WAS MISSING (IMPORTANT)
exports.deletePatient = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM patients WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Patient deleted");
    });
};