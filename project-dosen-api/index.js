const express = require('express');
const cors = require('cors');
const dosenRoutes = require('./routes/dosenRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/dosen', dosenRoutes);

// root
app.get('/', (req, res) => res.send('API Dosen berjalan'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
