import express from 'express'
import protect  from '../middlewares/auth.middleware.js'
import {
    addIncome,
    getAllIncome,
    updateIncome,
    deleteIncome,
    downloadIncomeExcel
} from '../controllers/income.controller.js'

const router = express.Router();

router.post("/add", protect, addIncome);
router.get("/get", protect, getAllIncome);
router.put("/:id", protect, updateIncome);
router.get("/downloadexcel", protect, downloadIncomeExcel);
router.delete("/:id", protect, deleteIncome);

export default router;