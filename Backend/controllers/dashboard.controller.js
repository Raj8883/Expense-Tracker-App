import { Income } from "../models/Income.model.js";
import { Expense } from "../models/Expense.model.js";
import { Types } from "mongoose";

const getDashboardData = async (req , res)=>{
    try {
        const userId=req.user.id;
        const userObjectId = new Types.ObjectId(String(userId));

        // fetch total income & expense
        const totalIncome = await Income.aggregate([
            {$match :{userId:userObjectId}},
            {$group:{_id:null,total:{$sum:"$amount"}}},
        ]);

        const totalExpense = await Expense.aggregate([
            {$match :{userId:userObjectId}},
            {$group:{_id:null,total:{$sum:"$amount"}}},
        ]);

        // Get income Transactions in last 60 days 
        const last60DaysIncomeTransactions = await Income.find({
            userId,
            date:{$gte:new Date(Date.now()-60*24*60*60*1000)},
        }).sort({date:-1});

        const incomeLast60Days=last60DaysIncomeTransactions.reduce(
            (sum ,transaction)=>sum+transaction.amount,
            0
        );

        // get expense transaction in last 30 days
        const last30DaysExpenseTransactions=await Expense.find({
            userId,
            date:{$gte:new Date(Date.now()-30*24*60*60*1000)},
        }).sort({date:-1});

        // Get total expense in last 30 days 
        const expenseLast30Days=last30DaysExpenseTransactions.reduce(
            (sum ,transaction)=>sum+transaction.amount,
            0
        );

        // Fetch last 5 income transactions
        const recentIncomeTransactions = await Income.find({userId}).sort({date:-1}).limit(5);
        
        // Fetch last 5 expense transactions
        const recentExpenseTransactions = await Expense.find({userId}).sort({date:-1}).limit(5);

        // Combine and sort recent transactions
        const lastTransactions=[
            ...recentIncomeTransactions.map((txn)=>({
                ...txn.toObject(),
                type:"income",
            })),
            ...recentExpenseTransactions.map((txn)=>({
                ...txn.toObject(),
                type:"expense",
            })),
        ].sort((a,b)=>new Date(b.date) - new Date(a.date)).slice(0, 10);

        // final response
        res.json({
            totalBalance:
            (totalIncome[0]?.total||0)-(totalExpense[0]?.total||0),
            totalIncome:totalIncome[0]?.total||0,
            totalExpense:totalExpense[0]?.total||0,
            last30DaysExpense:{
                total:expenseLast30Days,
                transactions:last30DaysExpenseTransactions,
            },
            last60DaysIncome :{
                total:incomeLast60Days,
                transactions:last60DaysIncomeTransactions,
            },
            recentTransactions:lastTransactions,
        });

    } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({message:"server error",error: error.message});
    }
}

export {getDashboardData}