const User = require('../Models/User');
const GenerateToken = require('../Middlewares/GenerteToken').generateToken;


const createUser = async (req, res) =>{
    try{
        const { Name, Email,Role,Password } = req.body;
        if(!Name || !Email || !Password){
            return res.status(400).json({ message: 'All fields are required' });}
        const existingUser = await User.findOne({ Email });

        if(existingUser){
            return res.status(409).json({ message: 'User already exists' });}
        
        const newUser = new User({ Name, Email,Password });
        await newUser.save();

        res.status(201).json({ message: 'User created successfully', user: newUser });

    }
    catch(err){
        res.status(500).json({ message: 'Error creating user', err });}  
        console.log(err)
}

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        if (!users||users.length===0) {
            return res.status(404).json({ message: 'No users found' });
        }
        res.status(200).json({ 'Users': users });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching users', err });
    }
}

const getUserById = async (req, res) => {
    try {
        const id = req.params.id;

        console.log(req.user.Role);
        if(req.user.Role !== 'admin' && req.user._id !== id){
            return res.status(403).json({ message: 'You are not authorized to perform this action' });
        }
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ user });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching user', err });
    }
}

const updateUser = async (req, res) => {
try {
    const { id } = req.params;
    const { Name, Email, Password, Role } = req.body;

    // 🔥 MUST be findById (real document)
    const user = await User.findById(id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if(req.user.Role !== 'admin' && req.user._id !== id){
        return res.status(403).json({ message: 'You are not authorized to perform this action' });
    }

    // Normal fields, allowed for user and admin
    if (Name) user.Name = Name;
    if (Email) user.Email = Email;
    if (Password) user.Password = Password;

    // Role field (only allowed for admin)
    if (Role) {
        if (req.user.role !== "admin") {
            return res.status(403).json({ message: "Only admin can change role" });
        }
    user.Role = Role;
    }
    // Triggers pre('save')
    await user.save();

    res.status(200).json({
        message: "User updated successfully",
        user,
    });
    } catch (err) {
    res.status(500).json({ message: err.message });
    }
};
    
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;

        if(req.user.Role !== 'admin' && req.user._id !== id){
            return res.status(403).json({ message: 'You are not authorized to delete this user' });
        }

        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully'});
    } catch (err) {
        res.status(500).json({ message: 'Error deleting user', err });
    }
}

const loginUser = async (req, res) => {
    try {
        // find user by email 
        const { Email, Password } = req.body;   
        const user = await User.findOne({ Email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        // check password
        const isPasswordValid = await user.comparePassword(Password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }
        
        // Generate JWT token
        const token = GenerateToken(user);
        
        // send token in response cookies to postman or browser
        res.cookie('token', token, { 
            httpOnly: true,
            secure: false, 
            sameSite: 'lax',
            maxAge: 60 * 60 * 1000 
        });
        res.status(200).json({ message: 'Login successful', user });

    } catch (err) {
        res.status(500).json({ message: 'Error logging in', err });
    }
}

const logoutUser = async (req, res) => {
    try {
        // Clear the token cookie along with other security attributes
        res.clearCookie('token',{
            httpOnly: true,
            secure: false, 
            sameSite: 'lax'
        });

        res.status(200).json({ message: 'Logout successful' });
    } catch (err) {
        res.status(500).json({ message: 'Error logging out', err });
    }
}

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser, loginUser, logoutUser };