const express = require('express');
const VerifyToken = require('../Middlewares/GenerteToken').verifyToken;
const AllowRole = require('../Middlewares/GenerteToken').AllowRole;
const router = express.Router();

const { createUser, getAllUsers, getUserById, updateUser, deleteUser, loginUser, logoutUser } = require('../Controller/User');

//New User
router.post('/register', createUser);
//Login User
router.post('/login', loginUser);
//Get All Users
router.get('/', VerifyToken, AllowRole('admin'), getAllUsers);
//Get User by ID
router.get('/:id', VerifyToken, AllowRole('admin', 'user'), getUserById);
//Update User 
router.put('/:id', VerifyToken, AllowRole('admin', 'user'), updateUser);
//Delete User, only Admin and the user can delete user
router.delete('/:id', VerifyToken, AllowRole('admin', 'user'), deleteUser);

//Logout User
router.post('/logout', VerifyToken, logoutUser);

module.exports = router;