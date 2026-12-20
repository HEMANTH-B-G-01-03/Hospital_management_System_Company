
// const snowflake = require('snowflake-sdk')

// let connection = null
// let connectionPromise = null

// function getSnowflakeConnection() {
//   if (connection && connection.isUp()) {
//     return Promise.resolve(connection)
//   }

//   if (connectionPromise) {
//     return connectionPromise
//   }

//   connection = snowflake.createConnection({
//     account: process.env.SNOWFLAKE_ACCOUNT,
//     username: process.env.SNOWFLAKE_USER,
//     password: process.env.SNOWFLAKE_PASSWORD,
//     warehouse: process.env.SNOWFLAKE_WAREHOUSE,
//     database: process.env.SNOWFLAKE_DATABASE,
//     schema: process.env.SNOWFLAKE_SCHEMA,
//     role: process.env.SNOWFLAKE_ROLE
//   })

//   connectionPromise = new Promise((resolve, reject) => {
//     connection.connect((err, conn) => {
//       if (err) {
//         connection = null
//         connectionPromise = null
//         return reject(err)
//       }

//       console.log('Snowflake connection established successfully')
//       resolve(conn)
//     })
//   })

//   return connectionPromise
// }

// module.exports = getSnowflakeConnection


const snowflake = require('snowflake-sdk')

let connection = null
let connectionPromise = null

function getSnowflakeConnection() {
  if (connection && connection.isUp()) {
    return Promise.resolve(connection)
  }

  if (connectionPromise) {
    return connectionPromise
  }

  connection = snowflake.createConnection({
    account: process.env.SNOWFLAKE_ACCOUNT,
    username: process.env.SNOWFLAKE_USER,
    password: process.env.SNOWFLAKE_PASSWORD,
    warehouse: process.env.SNOWFLAKE_WAREHOUSE,
    database: process.env.SNOWFLAKE_DATABASE,
    schema: process.env.SNOWFLAKE_SCHEMA,
    role: process.env.SNOWFLAKE_ROLE
  })

  connectionPromise = new Promise((resolve, reject) => {
    connection.connect((err, conn) => {
      if (err) {
        connection = null
        connectionPromise = null
        return reject(err)
      }

      console.log('Snowflake connection established successfully')
      resolve(conn)
    })
  })

  return connectionPromise
}

module.exports = getSnowflakeConnection
