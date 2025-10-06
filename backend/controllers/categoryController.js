const asyncHandler = require("express-async-handler");
const Category = require("../model/Category");
const Transaction = require("../model/Transaction");

const categoryController = {
    // add 
    create: asyncHandler(async (req, res) => {
        const { name, type } = req.body;
        if (!name || !type) {
            res.status(400).json({ message: "Name and Type are required for creating a category" })
        }

        // Convert the name to lowercase
        const normalizedName = name.toLowerCase();
        // Check if the type is valid
        const validTypes = ["income", "expense"];
        if (!validTypes.includes(type.toLowerCase())) {
            return res.status(400).json({ message: "Invalid category type. Must be either 'income' or 'expense'." });
        }
        // Check if the category already exists for the user
        const categoryExists = await Category.findOne({
            name: normalizedName,
            user: req.user
        });
        if (categoryExists) {
            return res.status(400).json({ message: `Category ${categoryExists.name} already exists` });
        }
        // Create the category
        const category = await Category.create({
            name: normalizedName,
            user: req.user,
            type,
        });

        res.status(201).json({ category, message: "Category created successfully" })
    }),

    // List all 
    lists: asyncHandler(async (req, res) => {
        const categories = await Category.find({ user: req.user });
        res.status(200).json(categories)
    }),

    // Update 
    update: asyncHandler(async (req, res) => {
        const categoryId = req.params.id;
        const { name, type } = req.body;
        const normalizedName = name.toLowerCase();
        const category = await Category.findById(categoryId);
        if (!category && category.user.toString() !== req.user.toString()) {
            return res.status(404).json({ message: "Category not found or user not authorized" });
        }
        // update the category
        const oldName = category.name;
        // Update category properties 
        category.name = name
        category.type = type || category.type
        const updatedCategory = await category.save();
        // update affected transaction
        if (oldName !== updatedCategory.name) {
            await Transaction.updateMany({
                user: req.user,
                category: oldName
            }, {
                $set: { category: updatedCategory.name }
            })
        }
        res.status(200).json({ updatedCategory, message: `Category ${oldName} updated successfully` })
    }),

    // Delete 
    delete: asyncHandler(async (req, res) => {
        const category = await Category.findById(req.params.id);
        if (category && category.user.toString() === req.user.toString()) {
            const defaultCategory = "Uncategorized";
            await Transaction.updateMany({
                user: req.user,
                category: category.name
            }, { $set: { category: defaultCategory } });
            // Remove category
            await Category.findByIdAndDelete(req.params.id);
            res.status(200).json({ message: `Category ${category.name} deleted successfully` })
        }
        else {
            res.status(404).json({ message: "Category not found or user not authorized" });
        }
    }),
}


module.exports = categoryController