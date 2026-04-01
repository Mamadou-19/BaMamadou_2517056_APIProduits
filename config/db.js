const mysql = require('mysql2');
// create a connection pool to the database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: "",     
  database: 'ba_mamadou_product_db',
  port: 3307    
});
//displqay a message if the connection is successful or if there is an error

pool.getConnection((err, connection) => {
  if (err) {
    console.error('Error connecting to the database:', err);
  } else {
    console.log('Connected to the database');
    connection.release();
  }
});
// export the connection
module.exports = pool.promise();