const Dosen = require('../models/dosenModel');

exports.getAllDosen = (req, res) => {
    Dosen.getAll((err, results) => {
        if (err) res.status(500).json({ error: err });
        else res.json(results);
    });
};

exports.getDosenById = (req, res) => {
    const nidn = req.params.nidn;

    Dosen.getById(nidn, (err, results) => {
        if (err) res.status(500).json({ error: err });
        else if (results.length === 0) res.status(404).json({ message: "Dosen tidak ditemukan" });
        else res.json(results[0]);
    });
};

exports.createDosen = (req, res) => {
    Dosen.create(req.body, (err, results) => {
        if (err) res.status(500).json({ error: err });
        else res.json({ message: "Dosen ditambahkan" });
    });
};

exports.updateDosen = (req, res) => {
    const nidn = req.params.nidn;

    Dosen.update(nidn, req.body, (err, results) => {
        if (err) res.status(500).json({ error: err });
        else res.json({ message: "Data dosen diperbarui" });
    });
};

exports.deleteDosen = (req, res) => {
    const nidn = req.params.nidn;

    Dosen.delete(nidn, (err, results) => {
        if (err) res.status(500).json({ error: err });
        else res.json({ message: "Dosen dihapus" });
    });
};
