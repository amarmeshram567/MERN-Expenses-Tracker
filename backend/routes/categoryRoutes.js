const express = require("express");
const categoryController = require("../controllers/categoryController");
const isAuth = require("../middelwares/isAuth");

const categoryRouter = express.Router();


// register user
categoryRouter.post("/categories/create", isAuth, categoryController.create)
// login user
categoryRouter.get('/categories/lists', isAuth, categoryController.lists)
// update category
categoryRouter.put('/categories/update/:id', isAuth, categoryController.update)
// delete category
categoryRouter.delete('/categories/delete/:id', isAuth, categoryController.delete)


module.exports = categoryRouter;

