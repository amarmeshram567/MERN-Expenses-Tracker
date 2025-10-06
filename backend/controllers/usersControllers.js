const asyncHandler = require("express-async-handler");
const User = require("../model/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// User Registration
const usersControllers = {
    // Register
    register: asyncHandler(async (req, res) => {
        const { username, email, password } = req.body
        // Validation
        if (!username || !email || !password) {
            res.status(400).json({ message: "Please fill all the fields" })
        }
        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            res.json({ message: "User already exists" })
        }

        // Hash the user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        // Create user
        const userCreated = await User.create({
            email,
            username,
            password: hashedPassword,
        })
        // res.json({ username: userCreated.username, email: userCreated.email, id: userCreated._id })
        res.json({ userCreated, message: "User registered successfully" })
    }),

    //  Login
    login: asyncHandler(async (req, res) => {
        // Get the user data
        const { email, password } = req.body
        if (!email || !password) {
            res.status(400).json({ message: "Please fill all the fields" })
        }
        // check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            res.json({ message: "User does not exist" })
        }

        // Check if password is correct
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(400).json({ message: "Invalid credentials" })
        }

        // Generate a token 
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
        res.json({
            message: "User logged in successfully",
            token,
            id: user._id,
            username: user.username,
            email: user.email
        })

        // res.json({ username: user.username, email: user.email, id: user._id })
        // res.json({ user, message: "User logged in successfully" })
    }),
    //  Profile
    profile: asyncHandler(async (req, res) => {
        // console.log(req.user);
        // find the user 
        const user = await User.findById(req.user);
        if (!user) {
            res.status(400).json({ message: "User not found" })
        }
        // send the response 
        res.json({ username: user.username, email: user.email })
    }),
    // Change Password
    changeUserPassword: asyncHandler(async (req, res) => {
        const { newPassword } = req.body;
        // find the user 
        const user = await User.findById(req.user);
        if (!user) {
            res.status(400).json({ message: "User not found" })
        }
        // Hash the user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
        // Resave the user
        await user.save({
            validateBeforeSave: false
        });
        // send the response 
        res.json({ message: "Password changed successfully" })
    }),

    // update email or username
    updateUserProfile: asyncHandler(async (req, res) => {
        const { email, username } = req.body;
        const updatedUser = await User.findByIdAndUpdate(req.user,
            { email, username },
            { new: true }
        );
        if (!updatedUser) {
            res.status(400).json({ message: "User not found" })
        }

        res.json({ message: "Profile updated successfully", updatedUser })

    })
}

module.exports = usersControllers