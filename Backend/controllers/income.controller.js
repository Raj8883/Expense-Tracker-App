import xlsx from 'xlsx'
import {Income} from '../models/Income.model.js'


const addIncome = async (req,res )=>{
    const userId = req.user.id;

    try {
        const {icon,source , amount , date}=req.body;

        if(!source || !amount || !date){
            return res.status(400).json({message:"All fields are required.."});

        }

        const newIncome = new Income ({
            userId,
            icon,
            source,
            amount,
            date:new Date(date)
        })

        await newIncome.save();
        res.status(200).json({newIncome});
        
    } catch (error) {
        res.status(500).json({message:"Server Error.."})
    }
}

const getAllIncome = async (req,res )=>{

    const userId=req.user.id;

    try {
        const income = await Income.find({userId}).sort({date:-1});
        res.json(income);
        
    } catch (error) {
        res.status(500).json({message:"Server Error."})
    }

}

const updateIncome = async (req, res) => {
    const userId = req.user.id;
    const incomeId = req.params.id;

    try {
        const { icon, source, amount, date } = req.body;

        if (!source || !amount || !date) {
            return res.status(400).json({ message: "All fields are required.." });
        }

        const income = await Income.findById(incomeId);
        
        if (!income) {
            return res.status(404).json({ message: "Income not found" });
        }

        // Check if the income belongs to the user
        if (income.userId.toString() !== userId) {
            return res.status(403).json({ message: "Unauthorized to update this income" });
        }

        income.icon = icon;
        income.source = source;
        income.amount = amount;
        income.date = new Date(date);

        await income.save();
        res.status(200).json({ message: "Income updated successfully", income });
    } catch (error) {
        res.status(500).json({ message: "Server Error.." });
    }
};

const deleteIncome = async (req,res )=>{

    try {
        await Income.findByIdAndDelete(req.params.id);
        res.json({message:"Income deleted successfully.."});
    } catch (error) {
        res.status(500).json({message:"Server error"});
    }

}

const downloadIncomeExcel = async (req,res )=>{
    const userId = req.user.id;
    try {
        const income = await Income.find({userId}).sort({date:-1});

        // prepare data for excel 
        const data = income.map((item)=>({
            Source: item.source,
            Amount : item.amount,
            Date: new Date(item.date).toLocaleDateString(),
        }));

        const wb=xlsx.utils.book_new();
        const ws=xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb,ws,"Income");
        const filePath = 'income_details.xlsx';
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

export {addIncome,getAllIncome,updateIncome,deleteIncome,downloadIncomeExcel}