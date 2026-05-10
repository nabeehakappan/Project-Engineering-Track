const express = require('express');
const dotenv = require('dotenv');
const confessionRoutes = require('./routes/confessionRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Mount all confession-related routes under the API version prefix.
app.use('/api/v1/confessions', confessionRoutes);

app.listen(PORT, () => {
  console.log(`running on ${PORT}`);
});