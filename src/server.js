const app = require( "./app.js");
const {connectDB} = require ("./config/db.js");
const dotenv = require( "dotenv");

dotenv.config();

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});