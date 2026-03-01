import React from 'react'
import { LuArrowRight } from 'react-icons/lu'
import moment from 'moment'
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const ExpenseTransactions = ({transactions,onSeeMore}) => {
  return (
    <div className='card'>
        <div className='flex items-center justify-between mb-3'>
            <div>
                <h5 className='text-lg md:text-xl font-bold text-gray-800'>Expenses</h5>
                <p className='text-xs text-gray-500 mt-0.5'>Recent expense transactions</p>
            </div>
            <button className='card-btn' onClick={onSeeMore}>
                <span className='hidden sm:inline'>See All</span>
                <span className='sm:hidden'>All</span>
                <LuArrowRight className='text-base'/>
            </button>
        </div>

        <div className='space-y-1'>
            {transactions?.slice(0,5)?.map((expense)=>{
                return <TransactionInfoCard 
                key={expense._id}
                title={expense.category}
                icon={expense.icon}
                date={moment(expense.date).format("DD MMM YYYY")}
                amount={expense.amount}
                type="expense"
                hiddenDeleteBtn
                />
            })}
        </div>
    </div>
  );
};

export default ExpenseTransactions
