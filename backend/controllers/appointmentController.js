const db = require('../config/db');

exports.getAppointments = (req, res) => {
    const sql = `
        SELECT a.id, p.name AS patient_name, d.name AS doctor_name, a.appointment_date
        FROM appointments a
        JOIN patients p ON a.patient_id = p.id
        JOIN doctors d ON a.doctor_id = d.id
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
};

exports.addAppointment = (req, res) => {
    const { patient_id, doctor_id, appointment_date } = req.body;

    db.query(
        "INSERT INTO appointments (patient_id, doctor_id, appointment_date) VALUES (?, ?, ?)",
        [patient_id, doctor_id, appointment_date],
        (err) => {
            if (err) return res.status(500).send(err);
            res.send("Appointment added");
        }
    );
};

exports.deleteAppointment = (req, res) => {
    const id = req.params.id;

    console.log("DELETE REQUEST FOR:", id);

    db.query("DELETE FROM appointments WHERE id = ?", [id], (err, result) => {
        if (err) {
            console.error("DELETE ERROR:", err);
            return res.status(500).send(err);
        }

        console.log("ROWS DELETED:", result.affectedRows);

        res.send("Deleted");
    });
};