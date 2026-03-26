

const empModel = require("../Models/empModel");



const empInsert = async(req,res)=>{
   const {empName,empCity,empNo,empSalary} =req.body;


    const dataSave = await empModel.create({
        empName:empName,
        empCity:empCity,
        empNo:empNo,
        empSalary:empSalary

    })

    res.status(200).json(dataSave);

}

const empDisplay=async(req,res)=>{
    const dataDisplay = await empModel.find();
    res.status(200).json(dataDisplay);
  
}

const empSearch = async(req,res)=>{
    const {empNo} = req.body;
    const dataSearch = await empModel.find({empNo:empNo})
    res.status(200).json(dataSearch)
}


const empDelete = async(req,res)=>{
    const myid = req.body.id;

    const dataDelete = await empModel.findByIdAndDelete(myid);
    res.status(200).json(dataDelete)

}


const empEdit = async(req,res)=>{
    const myid = req.body.id;

    const dataEdit=await empModel.findById(myid);
    res.status(200).json(dataEdit)
}



const empUpdate = async(req,res)=>{
    const {_id,empName,empCity,empNo,empSalary} = req.body;

    const dataUpdate = await empModel.findByIdAndUpdate(_id,{
        empName:empName,
        empCity:empCity,
        empNo:empNo,
        empSalary:empSalary
    })

    res.status(200).json(dataUpdate)
}


const empDetail=async(req,res)=>{
    const myid = req.body.id;

    const dataDetail = await empModel.findById(myid);
    res.status(200).json(dataDetail)
}

module.exports={
    empInsert,
    empDisplay,
    empSearch,
    empDelete,
    empEdit,
    empUpdate,
    empDetail
}