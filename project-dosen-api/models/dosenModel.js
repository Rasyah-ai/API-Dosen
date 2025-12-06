const db = require('../config/db');

const Dosen = {
    getAll: (callback) => {
        db.query("SELECT * FROM dosen", callback);
    },

    getById: (nidn, callback) => {
        db.query("SELECT * FROM dosen WHERE nidn = ?", [nidn], callback);
    },

    create: (data, callback) => {
        db.query("INSERT INTO dosen SET ?", data, callback);
    },

    update: (nidn, data, callback) => {
        db.query("UPDATE dosen SET ? WHERE nidn = ?", [data, nidn], callback);
    },

    delete: (nidn, callback) => {
        db.query("DELETE FROM dosen WHERE nidn = ?", [nidn], callback);
    }
};

module.exports = Dosen;
