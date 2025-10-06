const express = require("express");
const isAuth = require("../middelwares/isAuth");
const transactionController = require("../controllers/transactionController");

const transactionRouter = express.Router();


// add new transaction
transactionRouter.post("/transactions/create", isAuth, transactionController.create)

// list all transactions
transactionRouter.get('/transactions/lists', isAuth, transactionController.getFilteredTransactions)

// update a transaction
transactionRouter.put('/transactions/update/:id', isAuth, transactionController.update)

// delete a transaction
transactionRouter.delete('/transactions/delete/:id', isAuth, transactionController.delete)


module.exports = transactionRouter;

