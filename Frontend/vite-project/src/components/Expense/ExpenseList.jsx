import React from 'react'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
import { LuDownload } from 'react-icons/lu'
import moment from 'moment'

const ExpenseList = ({ transactions, onDelete, onEdit, onDownload }) => {
    return (
        <div className='card mt-6'>
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h5 className="text-lg md:text-xl font-bold text-gray-800">All Expenses</h5>
                    <p className='text-xs text-gray-500 mt-0.5'>Manage your expense transactions</p>
                </div>

                <button className='card-btn' onClick={onDownload}>
                    <LuDownload className="text-base" /> 
                    <span className='hidden sm:inline'>Download</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {transactions?.map((expense) => (
                    <TransactionInfoCard
                        key={expense._id}
                        title={expense.category}
                        icon={expense.icon}
                        date={moment(expense.date).format("DD MMM YYYY")}
                        amount={expense.amount}
                        type="expense"
                        onDelete={() => onDelete(expense._id)}
                        onEdit={() => onEdit(expense)}
                    />
                ))}
            </div>

        </div>
    )
}

export default ExpenseList
