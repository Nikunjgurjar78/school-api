const db = require('../config/db_config');

const School = {
    create: async (data) => {
        const { name, address, latitude, longitude } = data;
        const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
        return await db.execute(query, [name, address, latitude, longitude]);
    },
    
    getAll: async () => {
        const [rows] = await db.execute('SELECT * FROM schools');
        return rows;
    }
};

module.exports = School;