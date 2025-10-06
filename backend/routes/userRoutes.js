const express = require("express")
const usersControllers = require("../controllers/usersControllers")
const isAuth = require("../middelwares/isAuth")

const userRouter = express.Router()

// register user
userRouter.post("/users/register", usersControllers.register)
// login user
userRouter.post('/users/login', usersControllers.login)
// user profile
userRouter.get('/users/profile', isAuth, usersControllers.profile)
// change password
userRouter.put('/users/change-password', isAuth, usersControllers.changeUserPassword)
// update profile
userRouter.put('/users/update-profile', isAuth, usersControllers.updateUserProfile)


module.exports = userRouter