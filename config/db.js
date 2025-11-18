import {createPool} from 'mysql2/promise';

//Aqui hago el pool de conexiones

const poolConfig ={
    host:process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || null,
    database: process.env.DB_NAME || 'My-databaase',
    port: parseInt(process.env.DB_PORT)|| 3306,
    waitForConecctions: true,
    timezone: 'local',
    charset : 'utf8mb4',
    decimalNumbers: true,
    connectionLimit: 20,
    queueLimit : 100,
    idleTimeout: 30000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000
}



console.log('configuracion de MYSQL: ',  poolConfig);


export const pool = createPool(poolConfig);


pool.getConnection()
.then(connection =>{
    console.log("🆗 Conectado a Mysql. Base de datos actual: ",  connection.config.database);
    connection.release();
})
.catch(err =>{
    console.log("❎ Error en la conexion a MYSQL: ", err.message);
    process.exit(1);
} );


pool.query('Select DATABASE() as db')
.then(([rows])=>{
    console.log("🆗 Conectado a la base de datos: ", rows[0].db);
} )
.catch(err =>{
    console.log("❎ Error al conectar a la base de datos: ", err.message);
    process.exit(1);
    })
