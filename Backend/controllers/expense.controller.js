import xlsx from 'xlsx'
import {Expense} from '../models/Expense.model.js'


const addExpense = async (req,res )=>{
    const userId = req.user.id;

    try {
        const { icon,category , amount , date}=req.body;

        if(!category || !amount || !date){
            return res.status(400).json({message:"All fields are required.."});

        }

        const newExpense = new Expense ({
            userId,
            icon,
            category,
            amount,
            date:new Date(date)
        })

        await newExpense.save();
        res.status(200).json({newExpense});
        
    } catch (error) {
        res.status(500).json({message:"Server Error.."})
    }
}

const getAllExpense = async (req,res )=>{

    const userId=req.user.id;

    try {
        const expense = await Expense.find({userId}).sort({date:-1});
        res.json(expense);
        
    } catch (error) {
        res.status(500).json({message:"Server Error."})
    }

}

const updateExpense = async (req, res) => {
    const userId = req.user.id;
    const expenseId = req.params.id;

    try {
        const { icon, category, amount, date } = req.body;

        if (!category || !amount || !date) {
            return res.status(400).json({ message: "All fields are required.." });
        }

        const expense = await Expense.findById(expenseId);
        
        if (!expense) {
            return res.status(404).json({ message: "Expense not found" });
        }

        // Check if the expense belongs to the user
        if (expense.userId.toString() !== userId) {
            return res.status(403).json({ message: "Unauthorized to update this expense" });
        }

        expense.icon = icon;
        expense.category = category;
        expense.amount = amount;
        expense.date = new Date(date);

        await expense.save();
        res.status(200).json({ message: "Expense updated successfully", expense });
    } catch (error) {
        res.status(500).json({ message: "Server Error.." });
    }
};

const deleteExpense = async (req,res )=>{

    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({message:"Expense deleted successfully.."});
    } catch (error) {
        res.status(500).json({message:"Server error"});
    }

}

const downloadExpenseExcel = async (req,res )=>{
    const userId = req.user.id;
    try {
        const expense = await Expense.find({userId}).sort({date:-1});

        // prepare data for excel 
        const data = expense.map((item)=>({
            Category: item.category,
            Amount : item.amount,
            Date: new Date(item.date).toLocaleDateString(),
        }));

        const wb=xlsx.utils.book_new();
        const ws=xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Expense");
        const filePath = 'expense_details.xlsx';
        xlsx.writeFile(wb, filePath);
        res.download(filePath, (err) => {
            if (err) {
                console.error('Error downloading file:', err);
            }
        });
    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({message:'server error'});
        
    }

};

export {addExpense,getAllExpense,updateExpense,deleteExpense,downloadExpenseExcel}