import React from 'react'
import { LuArrowRight } from 'react-icons/lu';
import moment from 'moment'
import TransactionInfoCard from '../Cards/TransactionInfoCard.jsx'

const RecentTransactions = ({transactions,onSeeMore}) => {
  return (
    <div className="card">
        <div className='flex items-center justify-between mb-3'>
            <div>
                <h5 className='text-lg md:text-xl font-bold text-gray-800'>Recent Transactions</h5>
                <p className='text-xs text-gray-500 mt-0.5'>Latest activity overview</p>
            </div>
            <button className='card-btn' onClick={onSeeMore}>
                <span className='hidden sm:inline'>See All</span>
                <span className='sm:hidden'>All</span>
                <LuArrowRight className='text-base'/>
            </button>
        </div>
      <div className='space-y-1'>
        {transactions && transactions.length > 0 ? (
          transactions.slice(0,5).map((item)=>(
            <TransactionInfoCard 
            key={item._id}
            title={item.type== 'expense'? item.category : item.source}
            icon={item.icon}
            date={moment(item.date).format("DD MMM YYYY")}
            amount={item.amount}
            type={item.type}
            hiddenDeleteBtn
            />
          ))
        ) : (
          <div className='text-center py-8'>
            <p className='text-gray-500 text-sm'>No transactions yet</p>
            <p className='text-gray-400 text-xs mt-1'>Start adding your income and expenses</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RecentTransactions;
