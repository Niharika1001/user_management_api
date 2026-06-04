const User =
require("../models/User");


// GET ALL USERS

const getUsers =
async (req,res) => {

  try{

    const page =
    parseInt(req.query.page) || 1;

    const limit =
    parseInt(req.query.limit) || 5;

    const skip =
    (page - 1) * limit;

    let filter = {};

    if(req.query.age){

      filter.age =
      req.query.age;

    }

    if(req.query.city){

      filter.city =
      req.query.city;

    }

    let sort = {};

    if(req.query.sort){

      sort[
        req.query.sort
      ] = 1;

    }

    const users =
    await User.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limit);

    const totalUsers =
    await User.countDocuments(
      filter
    );

    res.status(200).json({

      totalUsers,

      totalPages:
      Math.ceil(
        totalUsers / limit
      ),

      currentPage:
      page,

      users

    });

  }
  catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};


// GET USER BY ID

const getUserById =
async (req,res) => {

  try{

    const user =
    await User.findById(
      req.params.id
    );

    if(!user){

      return res.status(404).json({
        message:"User not found"
      });

    }

    res.status(200).json(user);

  }
  catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};


// CREATE USER

const createUser =
async (req,res) => {

  try{

    const user =
    await User.create(
      req.body
    );

    res.status(201).json(user);

  }
  catch(error){

    res.status(400).json({
      message:error.message
    });

  }

};


// UPDATE USER

const updateUser =
async (req,res) => {

  try{

    const user =
    await User.findByIdAndUpdate(

      req.params.id,

      req.body,

      {
        new:true,
        runValidators:true
      }

    );

    if(!user){

      return res.status(404).json({
        message:"User not found"
      });

    }

    res.status(200).json(user);

  }
  catch(error){

    res.status(400).json({
      message:error.message
    });

  }

};


// DELETE USER

const deleteUser =
async (req,res) => {

  try{

    const user =
    await User.findByIdAndDelete(
      req.params.id
    );

    if(!user){

      return res.status(404).json({
        message:"User not found"
      });

    }

    res.status(200).json({
      message:
      "User deleted successfully"
    });

  }
  catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};


module.exports = {

  getUsers,

  getUserById,

  createUser,

  updateUser,

  deleteUser

};