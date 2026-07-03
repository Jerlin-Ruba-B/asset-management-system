const express = require('express')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
const db = require('./models/index.js')
app.use(express.json())
const employeeRoutes = require('./routes/employeeRoutes')
const assetCategoryRoutes = require('./routes/assetCategoryRoutes')

app.use('/employee',employeeRoutes)
app.use('/assetCategory',assetCategoryRoutes)

app.listen(process.env.PORT,() => {
    console.log(`Server is running on port ${process.env.PORT}`)
})

db.sequelize.authenticate().then(()=>{
    console.log("DB connected");
})
