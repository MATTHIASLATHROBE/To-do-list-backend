const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    Name:{ type: String, required: true },
    Email:{ type: String, required: true, unique: true },
    Role:{ type: String, enum: ['user', 'admin'], default: 'user' },
    Password:{ type: String, required: true },
    DateCreated:{ type: Date, default: Date.now }
})

userSchema.pre('save',async function(next){
    try{
    const user = this;
    if(!user.isModified('Password')){return next();}
    const hashedPassword = await bcrypt.hash(user.Password, 10);
    user.Password = hashedPassword;
    next();
    }
    catch(err){
        console.log('Error in pre-save hook:', err);
    }
})

userSchema.methods.comparePassword = async function(Password) {
    const user = this;
    const compare = await bcrypt.compare(Password, user.Password);
    return compare;
}
const User = mongoose.model('User', userSchema);

module.exports = User;