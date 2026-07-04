const db = require('../models');
const Employee = db.Employee;

const createEmployee = async(req,res) => {
    try{
        const {employeeCode,name,branch}= req.body;
        if(!employeeCode || !name || !branch){
            return res.status(400).json({message: 'All Input Fields are required'});
        }
        const alreadyExists = await Employee.findOne({where:{employeeCode:employeeCode}});
        if(alreadyExists){
            return res.status(400).json({message: 'Employee with this code already exists'});
        }
        const employee = await Employee.create({employeeCode,name,branch});
        return res.status(201).json({message: 'Employee created successfully',employee});

    } catch (error) {
        // console.log(error);
        // console.log(error.message);
        // console.log(error.parent);
        return res.status(500).json({message: 'Internal server error'});    
    }

}

const listEmployees = async(req,res) => {
    try{
        const {status,branch,page} = req.body;
        let limit = 5;
        let offset = ((page || 1)-1)*limit
        if(!status && !branch){
            const employeeList = await Employee.findAll({attributes:['id','employeeCode','name','branch','status'],order:[['createdAt','DESC']],limit,offset})
            return res.status(200).json({message: 'Fetched successfully',employeeList});
        }
        let cond={};
        if(status){
            cond.status = status 
        }
        if(branch){
            cond.branch = branch
        }
        const employeeList = await Employee.findAll({where :cond,attributes:['id','employeeCode','name','branch','status'],order:[['createdAt','DESC']],limit,offset})
        return res.status(200).json({message: 'Fetched successfully',employeeList});
    }catch(error){
        // console.log(error)
        return res.status(500).json({message: 'Internal server error'});
    }
}

const updateEmployee = async(req,res) => {
    try{
         const {employeeCode,name,branch,status,id}= req.body;
        if(!employeeCode || !name || !branch || !status || !id){
            return res.status(400).json({message: 'All Input Fields are required'});
        }
        const isExists = await Employee.findByPk(id);
        if(!isExists){
            return res.status(400).json({message: 'Employee with this code does not exist'});
        }
        const employeeWithSameCode = await Employee.findOne({where:{employeeCode,id:{[db.Sequelize.Op.ne]:id}}});
        if(employeeWithSameCode){
            return res.status(400).json({message: 'Employee with this code already exists'});
        }
        const updatedEmployee =await Employee.update({employeeCode,name,branch,status},{where:{id}});
        return res.status(200).json({message: 'Employee Details updated successfully',message:updatedEmployee});    
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

module.exports = {createEmployee,listEmployees,updateEmployee}

