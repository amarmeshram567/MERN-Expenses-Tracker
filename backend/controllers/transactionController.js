const asyncHandler = require("express-async-handler");
const Transaction = require("../model/Transaction");

const transactionController = {
    // add
    create: asyncHandler(async (req, res) => {
        const { type, category, amount, date, description } = req.body;
        if (!type || !amount || !date) {
            res.status(400).json({ message: "Type and Amount and date are required for creating a transaction" })
        }
        // Create the transaction
        const transaction = await Transaction.create({
            user: req.user,
            type, category, amount, date, description
        });
        res.status(201).json({ transaction, message: "Transaction created successfully" })
    }),

    // list all
    getFilteredTransactions: asyncHandler(async (req, res) => {
        const { type, startDate, endDate, category } = req.query;
        let filters = { user: req.user };
        if (startDate) {
            filters.date = { ...filters.date, $gte: new Date(startDate) };
        }
        if (endDate) {
            filters.date = { ...filters.date, $lte: new Date(endDate) };
        }
        if (type) {
            filters.type = type;
        }
        if (category) {
            if (category == "All") {
                // No category filter needed when filtering for 'All'
            }
            else if (category == "Uncategorized") {
                // Filter for transactions with no category
                filters.category = "Uncategorized";
            }
            else {
                filters.category = category;
            }
        }

        const transactions = await Transaction.find(filters).sort({ date: -1 });

        res.status(200).json(transactions)

    }),

    // update
    update: asyncHandler(async (req, res) => {
        // find the transaction
        const transaction = await Transaction.findById(req.params.id);
        if (transaction && transaction.user.toString() === req.user.toString()) {
            transaction.type = req.body.type || transaction.type;
            transaction.category = req.body.category || transaction.category;
            transaction.amount = req.body.amount || transaction.amount;
            transaction.date = req.body.date || transaction.date;
            transaction.description = req.body.description || transaction.description;
            // update 
            const updatedTransaction = await transaction.save();
            res.status(200).json({ updatedTransaction, message: "Transaction updated successfully" })
        }
    }),

    // delete
    delete: asyncHandler(async (req, res) => {
        const transaction = await Transaction.findById(req.params.id);
        if (transaction && transaction.user.toString() === req.user.toString()) {
            await Transaction.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: "Transaction deleted successfully" })
        }
    })
}


module.exports = transactionController