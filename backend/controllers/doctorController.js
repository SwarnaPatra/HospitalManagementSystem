const db = require('../config/db');

exports.getDoctors = (req, res) => {
    db.query("SELECT * FROM doctors", (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.addDoctor = (req, res) => {
    const { name, specialization, experience } = req.body;

    db.query(
        "INSERT INTO doctors (name, specialization, experience) VALUES (?, ?, ?)",
        [name, specialization, experience],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Doctor added");
        }
    );
};

exports.deleteDoctor = (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM doctors WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).send(err);
        res.send("Doctor deleted");
    });
};