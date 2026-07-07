const { password } = require("pg/lib/defaults");

const { pool } = require ('pg');

const pool = new pool({

user: 'root',
host: 'root',
database: 'GymZink',
password: '1234',
port: '5433',

});

pool.connect()
.then(()=> console.log('Conexion exitosa'))