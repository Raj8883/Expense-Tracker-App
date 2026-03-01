import express from 'express'
import protect  from '../middlewares/auth.middleware.js'
import {
    addExpense,
    getAllExpense,
    updateExpense,
    deleteExpense,
    downloadExpenseExcel
} from '../controllers/expense.controller.js'

const router = express.Router();

router.post("/add", protect, addExpense);
router.get("/get", protect, getAllExpense);
router.put("/:id", protect, updateExpense);
router.get("/downloadexcel", protect, downloadExpenseExcel);
router.delete("/:id", protect, deleteExpense);

export default router;