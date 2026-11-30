const mysql = require('mysql2/promise');
require('dotenv').config();

// Set DB_SOCKET (e.g. MAMP: /Applications/MAMP/tmp/mysql/mysql.sock) to connect
// through the unix socket instead of TCP host/port.
const connection = process.env.DB_SOCKET
  ? { socketPath: process.env.DB_SOCKET }
  : {
      host: process.env.DB_HOST || '127.0.0.1',
      port: parseInt(process.env.DB_PORT || '8889', 10),
    };

const pool = mysql.createPool({
  ...connection,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'edu_helthcare',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
