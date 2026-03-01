import React from 'react'
import { LuDownload } from 'react-icons/lu'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
import moment from 'moment'

const IncomeList = ({ transactions, onDelete, onEdit, onDownload }) => {

    return (
        <div className='card mt-6'>
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h5 className="text-lg md:text-xl font-bold text-gray-800">All Income Sources</h5>
                    <p className='text-xs text-gray-500 mt-0.5'>Manage your income transactions</p>
                </div>

                <button className='card-btn' onClick={onDownload}>
                    <LuDownload className="text-base" /> 
                    <span className='hidden sm:inline'>Download</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                {transactions?.map((income) => (
                    <TransactionInfoCard
                        key={income._id}
                        title={income.source}
                        icon={income.icon}
                        date={moment(income.date).format("DD MMM YYYY")}
                        amount={income.amount}
                        type="income"
                        onDelete={() => onDelete(income._id)}
                        onEdit={() => onEdit(income)}
                    />
                ))}
            </div>

        </div>
    )
}

export default IncomeList
