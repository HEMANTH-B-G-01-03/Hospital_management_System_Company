
// const getSnowflakeConnection = require('../config/snowflake')

// // Execute a Snowflake SQL query
// const executeQuery = (connection, sql) => {
//   return new Promise((resolve, reject) => {
//     connection.execute({
//       sqlText: sql,
//       complete: (err, stmt, rows) => {
//         if (err) {
//           return reject(err)
//         }
//         resolve(rows || [])
//       }
//     })
//   })
// }

// // Get all analytics data
// const getAnalytics = async (req, res) => {
//   try {
//     const connection = await getSnowflakeConnection()

//     // 1. KPI overview
//     const overview = await executeQuery(connection, `
//       SELECT
//         (SELECT COUNT(DISTINCT ID)
//          FROM PATIENTS) AS TOTAL_PATIENTS,

//         (SELECT COUNT(DISTINCT ID)
//          FROM DOCTORS) AS TOTAL_DOCTORS,

//         (SELECT COUNT(DISTINCT ID)
//          FROM APPOINTMENTS) AS TOTAL_APPOINTMENTS,

//         (SELECT COALESCE(SUM(AMOUNT), 0)
//          FROM BILLINGS) AS TOTAL_REVENUE,

//         (SELECT COALESCE(SUM(AMOUNT), 0)
//          FROM BILLINGS
//          WHERE RAW_DOCUMENT:status::STRING = 'Paid') AS PAID_REVENUE
//     `)

//     // 2. Patient gender distribution
//     const patientGender = await executeQuery(connection, `
//       SELECT
//         COALESCE(GENDER, RAW_DOCUMENT:gender::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM PATIENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 3. Patient condition distribution
//     const patientConditions = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:condition::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM PATIENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 4. Patient status distribution
//     const patientStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM PATIENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 5. Appointment status
//     const appointmentStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM APPOINTMENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 6. Monthly appointment trend
//     const monthlyAppointments = await executeQuery(connection, `
//       SELECT
//         TO_CHAR(APPOINTMENT_DATE, 'MON YYYY') AS MONTH,
//         COUNT(DISTINCT ID) AS APPOINTMENTS
//       FROM APPOINTMENTS
//       GROUP BY DATE_TRUNC('MONTH', APPOINTMENT_DATE),
//                TO_CHAR(APPOINTMENT_DATE, 'MON YYYY')
//       ORDER BY DATE_TRUNC('MONTH', APPOINTMENT_DATE)
//     `)

//     // 7. Doctors by specialization
//     // DISTINCT IDs avoid counting duplicate doctor records twice.
//     const doctorSpecializations = await executeQuery(connection, `
//       WITH UNIQUE_DOCTORS AS (
//         SELECT ID, SPECIALIZATION
//         FROM DOCTORS
//         QUALIFY ROW_NUMBER() OVER (
//           PARTITION BY ID ORDER BY CREATED_AT DESC
//         ) = 1
//       )
//       SELECT
//         COALESCE(SPECIALIZATION, 'Unknown') AS NAME,
//         COUNT(*) AS VALUE
//       FROM UNIQUE_DOCTORS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 8. Revenue by service
//     const revenueByService = await executeQuery(connection, `
//       SELECT
//         SERVICE AS NAME,
//         SUM(AMOUNT) AS REVENUE
//       FROM BILLINGS
//       GROUP BY SERVICE
//       ORDER BY REVENUE DESC
//     `)

//     // 9. Billing status distribution
//     const billingStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE,
//         SUM(AMOUNT) AS AMOUNT
//       FROM BILLINGS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 10. Doctor workload
//     const doctorWorkload = await executeQuery(connection, `
//       WITH UNIQUE_DOCTORS AS (
//         SELECT ID, NAME
//         FROM DOCTORS
//         QUALIFY ROW_NUMBER() OVER (
//           PARTITION BY ID ORDER BY CREATED_AT DESC
//         ) = 1
//       )
//       SELECT
//         D.NAME,
//         COUNT(DISTINCT A.ID) AS APPOINTMENTS
//       FROM UNIQUE_DOCTORS D
//       LEFT JOIN APPOINTMENTS A
//         ON A.DOCTOR_ID = D.ID
//       GROUP BY D.ID, D.NAME
//       ORDER BY APPOINTMENTS DESC
//       LIMIT 10
//     `)

//     // 11. Top billing records
//     const topBills = await executeQuery(connection, `
//       SELECT
//         ID,
//         INVOICE_NUMBER,
//         PATIENT_ID,
//         SERVICE,
//         AMOUNT,
//         RAW_DOCUMENT:status::STRING AS STATUS,
//         CREATED_AT
//       FROM BILLINGS
//       ORDER BY AMOUNT DESC
//       LIMIT 10
//     `)

//     const kpi = overview[0] || {}

//     res.status(200).json({
//       success: true,

//       kpis: {
//         patients: Number(kpi.TOTAL_PATIENTS || 0),
//         doctors: Number(kpi.TOTAL_DOCTORS || 0),
//         appointments: Number(kpi.TOTAL_APPOINTMENTS || 0),
//         revenue: Number(kpi.TOTAL_REVENUE || 0),
//         paidRevenue: Number(kpi.PAID_REVENUE || 0),
//         outstandingRevenue:
//           Number(kpi.TOTAL_REVENUE || 0) -
//           Number(kpi.PAID_REVENUE || 0)
//       },

//       patientGender,
//       patientConditions,
//       patientStatus,
//       appointmentStatus,
//       monthlyAppointments,
//       doctorSpecializations,
//       revenueByService,
//       billingStatus,
//       doctorWorkload,
//       topBills
//     })

//   } catch (error) {
//     // console.error('Analytics API error:', error)
//     console.error('Analytics API error details:')
// console.dir(error, { depth: null })

//     res.status(500).json({
//       success: false,
//       message: 'Unable to fetch analytics from Snowflake.',
//       error: error.message
//     })
//   }
// }

// module.exports = { getAnalytics }




// const getSnowflakeConnection = require('../config/snowflake')

// // Execute a Snowflake SQL query
// const executeQuery = (connection, sql) => {
//   return new Promise((resolve, reject) => {
//     connection.execute({
//       sqlText: sql,
//       complete: (err, stmt, rows) => {
//         if (err) {
//           console.error('Snowflake SQL execution failed:')
//           console.error('SQL:', sql)
//           console.error('Statement:', stmt)
//           console.error('Error:', err)

//           return reject(err)
//         }

//         resolve(rows || [])
//       }
//     })
//   })
// }

// // Get all analytics data
// const getAnalytics = async (req, res) => {
//   try {
//     console.log('Connecting to Snowflake...')

//     const connection = await getSnowflakeConnection()

//     console.log('Snowflake connected. Fetching analytics...')

//     // 1. KPI overview
//     const overview = await executeQuery(connection, `
//       SELECT
//         (SELECT COUNT(DISTINCT ID) FROM PATIENTS) AS TOTAL_PATIENTS,
//         (SELECT COUNT(DISTINCT ID) FROM DOCTORS) AS TOTAL_DOCTORS,
//         (SELECT COUNT(DISTINCT ID) FROM APPOINTMENTS) AS TOTAL_APPOINTMENTS,
//         (SELECT COALESCE(SUM(AMOUNT), 0) FROM BILLINGS) AS TOTAL_REVENUE,
//         (SELECT COALESCE(SUM(AMOUNT), 0)
//          FROM BILLINGS
//          WHERE RAW_DOCUMENT:status::STRING = 'Paid') AS PAID_REVENUE
//     `)

//     // 2. Patient gender distribution
//     const patientGender = await executeQuery(connection, `
//       SELECT
//         COALESCE(GENDER, RAW_DOCUMENT:gender::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM PATIENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // // 3. Patient condition distribution
//     // const patientConditions = await executeQuery(connection, `
//     //   SELECT
//     //     COALESCE(CONDITION, RAW_DOCUMENT:condition::STRING, 'Unknown') AS NAME,
//     //     COUNT(DISTINCT ID) AS VALUE
//     //   FROM PATIENTS
//     //   GROUP BY 1
//     //   ORDER BY VALUE DESC
//     // `)


// // 3. Patient condition distribution
// const patientConditions = await executeQuery(connection, `
//   SELECT
//     COALESCE(RAW_DOCUMENT:condition::STRING, 'Unknown') AS NAME,
//     COUNT(DISTINCT ID) AS VALUE
//   FROM PATIENTS
//   GROUP BY 1
//   ORDER BY VALUE DESC
// `)

//     // 4. Patient status distribution
//     const patientStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM PATIENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 5. Appointment status
//     const appointmentStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE
//       FROM APPOINTMENTS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 6. Monthly appointment trend
//     const monthlyAppointments = await executeQuery(connection, `
//       SELECT
//         TO_CHAR(APPOINTMENT_DATE, 'MON YYYY') AS MONTH,
//         COUNT(DISTINCT ID) AS APPOINTMENTS
//       FROM APPOINTMENTS
//       GROUP BY DATE_TRUNC('MONTH', APPOINTMENT_DATE),
//                TO_CHAR(APPOINTMENT_DATE, 'MON YYYY')
//       ORDER BY DATE_TRUNC('MONTH', APPOINTMENT_DATE)
//     `)

//     // 7. Doctors by specialization
//     const doctorSpecializations = await executeQuery(connection, `
//       WITH UNIQUE_DOCTORS AS (
//         SELECT ID, SPECIALIZATION
//         FROM DOCTORS
//         QUALIFY ROW_NUMBER() OVER (
//           PARTITION BY ID ORDER BY CREATED_AT DESC
//         ) = 1
//       )
//       SELECT
//         COALESCE(SPECIALIZATION, 'Unknown') AS NAME,
//         COUNT(*) AS VALUE
//       FROM UNIQUE_DOCTORS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 8. Revenue by service
//     const revenueByService = await executeQuery(connection, `
//       SELECT
//         SERVICE AS NAME,
//         SUM(AMOUNT) AS REVENUE
//       FROM BILLINGS
//       GROUP BY SERVICE
//       ORDER BY REVENUE DESC
//     `)

//     // 9. Billing status distribution
//     const billingStatus = await executeQuery(connection, `
//       SELECT
//         COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
//         COUNT(DISTINCT ID) AS VALUE,
//         SUM(AMOUNT) AS AMOUNT
//       FROM BILLINGS
//       GROUP BY 1
//       ORDER BY VALUE DESC
//     `)

//     // 10. Doctor workload
//     const doctorWorkload = await executeQuery(connection, `
//       WITH UNIQUE_DOCTORS AS (
//         SELECT ID, NAME
//         FROM DOCTORS
//         QUALIFY ROW_NUMBER() OVER (
//           PARTITION BY ID ORDER BY CREATED_AT DESC
//         ) = 1
//       )
//       SELECT
//         D.NAME,
//         COUNT(DISTINCT A.ID) AS APPOINTMENTS
//       FROM UNIQUE_DOCTORS D
//       LEFT JOIN APPOINTMENTS A
//         ON A.DOCTOR_ID = D.ID
//       GROUP BY D.ID, D.NAME
//       ORDER BY APPOINTMENTS DESC
//       LIMIT 10
//     `)

//     // 11. Top billing records
//     const topBills = await executeQuery(connection, `
//       SELECT
//         ID,
//         INVOICE_NUMBER,
//         PATIENT_ID,
//         SERVICE,
//         AMOUNT,
//         RAW_DOCUMENT:status::STRING AS STATUS,
//         CREATED_AT
//       FROM BILLINGS
//       ORDER BY AMOUNT DESC
//       LIMIT 10
//     `)

//     const kpi = overview[0] || {}

//     console.log('All Snowflake analytics queries completed successfully.')

//     res.status(200).json({
//       success: true,

//       kpis: {
//         patients: Number(kpi.TOTAL_PATIENTS || 0),
//         doctors: Number(kpi.TOTAL_DOCTORS || 0),
//         appointments: Number(kpi.TOTAL_APPOINTMENTS || 0),
//         revenue: Number(kpi.TOTAL_REVENUE || 0),
//         paidRevenue: Number(kpi.PAID_REVENUE || 0),
//         outstandingRevenue:
//           Number(kpi.TOTAL_REVENUE || 0) -
//           Number(kpi.PAID_REVENUE || 0)
//       },

//       patientGender,
//       patientConditions,
//       patientStatus,
//       appointmentStatus,
//       monthlyAppointments,
//       doctorSpecializations,
//       revenueByService,
//       billingStatus,
//       doctorWorkload,
//       topBills
//     })

//   } catch (error) {
//     console.error('\n========== SNOWFLAKE ANALYTICS ERROR ==========')

//     console.error('Message:', error.message)
//     console.error('Code:', error.code)
//     console.error('SQL State:', error.sqlState)
//     console.error('Stack:', error.stack)

//     console.dir(error, { depth: 5 })

//     console.error('================================================\n')

//     res.status(500).json({
//       success: false,
//       message: 'Unable to fetch analytics from Snowflake.',
//       error: error.message
//     })
//   }
// }

// module.exports = { getAnalytics }




const getSnowflakeConnection = require('../config/snowflake')

// Execute a Snowflake SQL query
const executeQuery = (connection, sql) => {
  return new Promise((resolve, reject) => {
    connection.execute({
      sqlText: sql,
      complete: (err, stmt, rows) => {
        if (err) {
          console.error('Snowflake SQL execution failed:')
          console.error('SQL:', sql)
          console.error('Statement:', stmt)
          console.error('Error:', err)

          return reject(err)
        }

        resolve(rows || [])
      }
    })
  })
}

// Get all analytics data
const getAnalytics = async (req, res) => {
  try {
    console.log('Connecting to Snowflake...')

    const connection = await getSnowflakeConnection()

    console.log('Snowflake connected. Fetching analytics...')

    // 1. KPI overview
    const overview = await executeQuery(connection, `
      SELECT
        (SELECT COUNT(DISTINCT ID) FROM PATIENTS) AS TOTAL_PATIENTS,
        (SELECT COUNT(DISTINCT ID) FROM DOCTORS) AS TOTAL_DOCTORS,
        (SELECT COUNT(DISTINCT ID) FROM APPOINTMENTS) AS TOTAL_APPOINTMENTS,
        (SELECT COALESCE(SUM(AMOUNT), 0) FROM BILLINGS) AS TOTAL_REVENUE,
        (SELECT COALESCE(SUM(AMOUNT), 0)
         FROM BILLINGS
         WHERE RAW_DOCUMENT:status::STRING = 'Paid') AS PAID_REVENUE
    `)

    // 2. Patient gender distribution
    const patientGender = await executeQuery(connection, `
      SELECT
        COALESCE(GENDER, RAW_DOCUMENT:gender::STRING, 'Unknown') AS NAME,
        COUNT(DISTINCT ID) AS VALUE
      FROM PATIENTS
      GROUP BY 1
      ORDER BY VALUE DESC
    `)

    // // 3. Patient condition distribution
    // const patientConditions = await executeQuery(connection, `
    //   SELECT
    //     COALESCE(CONDITION, RAW_DOCUMENT:condition::STRING, 'Unknown') AS NAME,
    //     COUNT(DISTINCT ID) AS VALUE
    //   FROM PATIENTS
    //   GROUP BY 1
    //   ORDER BY VALUE DESC
    // `)


// 3. Patient condition distribution
const patientConditions = await executeQuery(connection, `
  SELECT
    COALESCE(RAW_DOCUMENT:condition::STRING, 'Unknown') AS NAME,
    COUNT(DISTINCT ID) AS VALUE
  FROM PATIENTS
  GROUP BY 1
  ORDER BY VALUE DESC
`)

    // 4. Patient status distribution
    const patientStatus = await executeQuery(connection, `
      SELECT
        COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
        COUNT(DISTINCT ID) AS VALUE
      FROM PATIENTS
      GROUP BY 1
      ORDER BY VALUE DESC
    `)

    // 5. Appointment status
    const appointmentStatus = await executeQuery(connection, `
      SELECT
        COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
        COUNT(DISTINCT ID) AS VALUE
      FROM APPOINTMENTS
      GROUP BY 1
      ORDER BY VALUE DESC
    `)

    // 6. Monthly appointment trend
    const monthlyAppointments = await executeQuery(connection, `
      SELECT
        TO_CHAR(APPOINTMENT_DATE, 'MON YYYY') AS MONTH,
        COUNT(DISTINCT ID) AS APPOINTMENTS
      FROM APPOINTMENTS
      GROUP BY DATE_TRUNC('MONTH', APPOINTMENT_DATE),
               TO_CHAR(APPOINTMENT_DATE, 'MON YYYY')
      ORDER BY DATE_TRUNC('MONTH', APPOINTMENT_DATE)
    `)

    // 7. Doctors by specialization
    const doctorSpecializations = await executeQuery(connection, `
      WITH UNIQUE_DOCTORS AS (
        SELECT ID, SPECIALIZATION
        FROM DOCTORS
        QUALIFY ROW_NUMBER() OVER (
          PARTITION BY ID ORDER BY CREATED_AT DESC
        ) = 1
      )
      SELECT
        COALESCE(SPECIALIZATION, 'Unknown') AS NAME,
        COUNT(*) AS VALUE
      FROM UNIQUE_DOCTORS
      GROUP BY 1
      ORDER BY VALUE DESC
    `)

    // 8. Revenue by service
    const revenueByService = await executeQuery(connection, `
      SELECT
        SERVICE AS NAME,
        SUM(AMOUNT) AS REVENUE
      FROM BILLINGS
      GROUP BY SERVICE
      ORDER BY REVENUE DESC
    `)

    // 9. Billing status distribution
    const billingStatus = await executeQuery(connection, `
      SELECT
        COALESCE(RAW_DOCUMENT:status::STRING, 'Unknown') AS NAME,
        COUNT(DISTINCT ID) AS VALUE,
        SUM(AMOUNT) AS AMOUNT
      FROM BILLINGS
      GROUP BY 1
      ORDER BY VALUE DESC
    `)

    // 10. Doctor workload
    const doctorWorkload = await executeQuery(connection, `
      WITH UNIQUE_DOCTORS AS (
        SELECT ID, NAME
        FROM DOCTORS
        QUALIFY ROW_NUMBER() OVER (
          PARTITION BY ID ORDER BY CREATED_AT DESC
        ) = 1
      )
      SELECT
        D.NAME,
        COUNT(DISTINCT A.ID) AS APPOINTMENTS
      FROM UNIQUE_DOCTORS D
      LEFT JOIN APPOINTMENTS A
        ON A.DOCTOR_ID = D.ID
      GROUP BY D.ID, D.NAME
      ORDER BY APPOINTMENTS DESC
      LIMIT 10
    `)

    // 11. Top billing records
    const topBills = await executeQuery(connection, `
      SELECT
        ID,
        INVOICE_NUMBER,
        PATIENT_ID,
        SERVICE,
        AMOUNT,
        RAW_DOCUMENT:status::STRING AS STATUS,
        CREATED_AT
      FROM BILLINGS
      ORDER BY AMOUNT DESC
      LIMIT 10
    `)

    const kpi = overview[0] || {}

    console.log('All Snowflake analytics queries completed successfully.')

    res.status(200).json({
      success: true,

      kpis: {
        patients: Number(kpi.TOTAL_PATIENTS || 0),
        doctors: Number(kpi.TOTAL_DOCTORS || 0),
        appointments: Number(kpi.TOTAL_APPOINTMENTS || 0),
        revenue: Number(kpi.TOTAL_REVENUE || 0),
        paidRevenue: Number(kpi.PAID_REVENUE || 0),
        outstandingRevenue:
          Number(kpi.TOTAL_REVENUE || 0) -
          Number(kpi.PAID_REVENUE || 0)
      },

      patientGender,
      patientConditions,
      patientStatus,
      appointmentStatus,
      monthlyAppointments,
      doctorSpecializations,
      revenueByService,
      billingStatus,
      doctorWorkload,
      topBills
    })

  } catch (error) {
    console.error('\n========== SNOWFLAKE ANALYTICS ERROR ==========')

    console.error('Message:', error.message)
    console.error('Code:', error.code)
    console.error('SQL State:', error.sqlState)
    console.error('Stack:', error.stack)

    console.dir(error, { depth: 5 })

    console.error('================================================\n')

    res.status(500).json({
      success: false,
      message: 'Unable to fetch analytics from Snowflake.',
      error: error.message
    })
  }
}

module.exports = { getAnalytics }
