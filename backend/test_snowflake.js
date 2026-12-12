
// // // require('dotenv').config()

// // // const getSnowflakeConnection = require('./config/snowflake')

// // // const requiredVariables = [
// // //   'SNOWFLAKE_ACCOUNT',
// // //   'SNOWFLAKE_USER',
// // //   'SNOWFLAKE_PASSWORD',
// // //   'SNOWFLAKE_WAREHOUSE',
// // //   'SNOWFLAKE_DATABASE',
// // //   'SNOWFLAKE_SCHEMA',
// // //   'SNOWFLAKE_ROLE'
// // // ]

// // // const missing = requiredVariables.filter(
// // //   key => !process.env[key]
// // // )

// // // if (missing.length > 0) {
// // //   console.error('Missing environment variables:', missing.join(', '))
// // //   process.exit(1)
// // // }

// // // async function testConnection() {
// // //   let conn

// // //   try {
// // //     conn = await getSnowflakeConnection()

// // //     conn.execute({
// // //       sqlText: `
// // //         SELECT
// // //           CURRENT_VERSION() AS SNOWFLAKE_VERSION,
// // //           CURRENT_DATABASE() AS DATABASE_NAME,
// // //           CURRENT_SCHEMA() AS SCHEMA_NAME,
// // //           CURRENT_WAREHOUSE() AS WAREHOUSE_NAME
// // //       `,
// // //       complete: (err, stmt, rows) => {
// // //         if (err) {
// // //           console.error('Query failed:', err.message)
// // //         } else {
// // //           console.log('Snowflake connection and query successful!')
// // //           console.table(rows)
// // //         }

// // //         conn.destroy(destroyErr => {
// // //           if (destroyErr) {
// // //             console.error('Connection close error:', destroyErr.message)
// // //           } else {
// // //             console.log('Snowflake connection closed.')
// // //           }
// // //         })
// // //       }
// // //     })
// // //   } catch (error) {
// // //     console.error('Snowflake connection failed:', error.message)

// // //     if (conn) {
// // //       conn.destroy(() => {})
// // //     }

// // //     process.exitCode = 1
// // //   }
// // // }

// // // testConnection()



// // require('dotenv').config()
// // const getSnowflakeConnection = require('./config/snowflake')

// // async function testTables() {
// //   let conn

// //   try {
// //     conn = await getSnowflakeConnection()

// //     conn.execute({
// //       sqlText: 'SHOW TABLES IN SCHEMA NEXUSCARE_DB.HOSPITAL',
// //       complete: (err, stmt, rows) => {
// //         if (err) {
// //           console.error('Table inspection failed:', err.message)
// //         } else {
// //           console.log('Existing Snowflake tables:')
// //           console.table(rows)
// //         }

// //         conn.destroy(() => {
// //           console.log('Connection closed.')
// //         })
// //       }
// //     })
// //   } catch (error) {
// //     console.error('Connection failed:', error.message)
// //     process.exitCode = 1
// //   }
// // }

// // testTables()




// require('dotenv').config()
// const getSnowflakeConnection = require('./config/snowflake')

// async function inspectTables() {
//   let conn

//   try {
//     conn = await getSnowflakeConnection()

//     const tables = [
//       'APPOINTMENTS',
//       'BILLINGS',
//       'DOCTORS',
//       'PATIENTS',
//       'USERS'
//     ]

//     for (const table of tables) {
//       console.log(`\n========== ${table} ==========`)

//       await new Promise((resolve, reject) => {
//         conn.execute({
//           sqlText: `DESCRIBE TABLE NEXUSCARE_DB.HOSPITAL.${table}`,
//           complete: (err, stmt, rows) => {
//             if (err) return reject(err)

//             console.table(
//               rows.map(row => ({
//                 COLUMN_NAME: row.name,
//                 DATA_TYPE: row.type,
//                 NULLABLE: row.nullable
//               }))
//             )

//             resolve()
//           }
//         })
//       })
//     }
//   } catch (error) {
//     console.error('Inspection failed:', error.message)
//     process.exitCode = 1
//   } finally {
//     if (conn) {
//       conn.destroy(() => console.log('\nSnowflake connection closed.'))
//     }
//   }
// }

// inspectTables()




// require('dotenv').config()
// const getSnowflakeConnection = require('./config/snowflake')

// async function runAnalytics() {
//   let conn

//   try {
//     conn = await getSnowflakeConnection()

//     const queries = [
//       {
//         title: 'TOTAL PATIENTS',
//         sql: `
//           SELECT COUNT(*) AS TOTAL_PATIENTS
//           FROM NEXUSCARE_DB.HOSPITAL.PATIENTS
//         `
//       },
//       {
//         title: 'GENDER DISTRIBUTION',
//         sql: `
//           SELECT GENDER, COUNT(*) AS PATIENT_COUNT
//           FROM NEXUSCARE_DB.HOSPITAL.PATIENTS
//           GROUP BY GENDER
//           ORDER BY PATIENT_COUNT DESC
//         `
//       },
//       {
//         title: 'AGE DISTRIBUTION',
//         sql: `
//           SELECT
//             CASE
//               WHEN AGE < 18 THEN 'Below 18'
//               WHEN AGE BETWEEN 18 AND 30 THEN '18-30'
//               WHEN AGE BETWEEN 31 AND 45 THEN '31-45'
//               WHEN AGE BETWEEN 46 AND 60 THEN '46-60'
//               ELSE 'Above 60'
//             END AS AGE_GROUP,
//             COUNT(*) AS PATIENT_COUNT
//           FROM NEXUSCARE_DB.HOSPITAL.PATIENTS
//           GROUP BY AGE_GROUP
//           ORDER BY MIN(AGE)
//         `
//       }
//     ]

//     for (const query of queries) {
//       console.log(`\n========== ${query.title} ==========`)

//       await new Promise((resolve, reject) => {
//         conn.execute({
//           sqlText: query.sql,
//           complete: (err, stmt, rows) => {
//             if (err) return reject(err)
//             console.table(rows)
//             resolve()
//           }
//         })
//       })
//     }
//   } catch (error) {
//     console.error('Analytics error:', error.message)
//     process.exitCode = 1
//   } finally {
//     if (conn) {
//       conn.destroy(() => console.log('\nAnalytics session closed.'))
//     }
//   }
// }

// runAnalytics()


// require('dotenv').config()
// const getSnowflakeConnection = require('./config/snowflake')

// async function verifyPatients() {
//   let conn

//   try {
//     conn = await getSnowflakeConnection()

//     conn.execute({
//       sqlText: `
//         SELECT NAME, AGE, GENDER
//         FROM NEXUSCARE_DB.HOSPITAL.PATIENTS
//         LIMIT 10
//       `,
//       complete: (err, stmt, rows) => {
//         if (err) {
//           console.error('Query failed:', err.message)
//         } else {
//           console.log('Verified patient records:')
//           console.table(rows)
//         }

//         conn.destroy(() => {
//           console.log('Connection closed.')
//         })
//       }
//     })
//   } catch (error) {
//     console.error('Connection error:', error.message)
//     if (conn) conn.destroy()
//   }
// }

// verifyPatients()




require('dotenv').config()
const getSnowflakeConnection = require('./config/snowflake')

async function fixPatientColumns() {
  let conn

  try {
    conn = await getSnowflakeConnection()

    conn.execute({
      sqlText: `
        UPDATE NEXUSCARE_DB.HOSPITAL.PATIENTS
        SET
          NAME = RAW_DOCUMENT:name::STRING,
          AGE = TRY_TO_NUMBER(RAW_DOCUMENT:age::STRING),
          GENDER = RAW_DOCUMENT:gender::STRING
        WHERE RAW_DOCUMENT IS NOT NULL
      `,
      complete: (err, stmt) => {
        if (err) {
          console.error('Update failed:', err.message)
        } else {
          console.log('Patient columns updated successfully!')
          console.log('Rows affected:', stmt.getNumRowsUpdated())
        }

        conn.destroy(() => {
          console.log('Connection closed.')
        })
      }
    })
  } catch (error) {
    console.error('Error:', error.message)
    if (conn) conn.destroy()
  }
}

fixPatientColumns()
