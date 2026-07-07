const express = require('express')
const path = require('path')
const app = express()
const dotenv = require('dotenv')
dotenv.config()
const db = require('./models/index.js')
app.use(express.json())
const employeeRoutes = require('./routes/employeeRoutes')
const assetCategoryRoutes = require('./routes/assetCategoryRoutes')
const assetRoutes = require('./routes/assetRoutes')
const assetIssued = require('./routes/assetIssuedRoute.js')
const dashboard = require('./routes/dashboardRoute.js')
// const { title } = require('process')


app.set("view engine","pug");
app.set("views",path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,'public')))


app.use('/employee',employeeRoutes)
app.use('/assetCategory',assetCategoryRoutes)
app.use('/asset',assetRoutes)
app.use('/assetIssued',assetIssued)
app.use('/',dashboard)

app.get("/",(req,res)=>{
    res.render("index")
})

app.get("/employees",(req,res)=>{
    res.render("employee/list")
})

app.get("/employees/add",(req,res)=>{
    res.render("employee/form",{
        title : "Add Employee",
        employee:null
    })
})

app.get("/employees/edit/:id",(req,res)=>{
    res.render("employee/form",{
        title : "Edit Employee",
        employee:{
            employeeCode:"EMP001",
            employeeName:"John",
            branch:"IT",
            status:"Active"
        }
    })
})

app.get("/assets",(req,res)=>{
    res.render("asset/list")
})

app.get("/assets/add",(req,res)=>{
    res.render("asset/form",{
        title:"Add Asset"
    })
})

app.get("/assets/edit/:id",(req,res)=>{
    res.render("asset/form",{
        title:"Edit Asset"
    })
})

app.get("/assetissues",(req,res)=>{
    res.render("assetIssue/list")
})

app.get("/assetissues/add",(req,res)=>{
    res.render("assetIssue/form",{
        title:"Issue Asset"
    })
})

app.get("/assetissues/edit/:id",(req,res)=>{
    res.render("assetIssue/form",{
        title:"Edit Asset Issued"
    })
})

app.get('/reports',(req,res)=>{
    res.render("report/list")
})

app.listen(process.env.PORT,() => {
    console.log(`Server is running on port ${process.env.PORT}`)
})

db.sequelize.authenticate().then(()=>{
    console.log("DB connected");
})
