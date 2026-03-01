import React from 'react'
import TransactionInfoCard from '../Cards/TransactionInfoCard'
import moment from 'moment'
import { LuArrowRight } from 'react-icons/lu'

const RecentIncome = ({ transactions, onSeeMore }) => {
    return (
        <div className='card'>
            <div className='flex items-center justify-between mb-3'>
                <div>
                    <h5 className='text-lg md:text-xl font-bold text-gray-800'>Income</h5>
                    <p className='text-xs text-gray-500 mt-0.5'>Recent income transactions</p>
                </div>

                <button className='card-btn' onClick={onSeeMore}>
                    <span className='hidden sm:inline'>See All</span>
                    <span className='sm:hidden'>All</span>
                    <LuArrowRight className='text-base' />
                </button>
            </div>
            <div className='space-y-1'>
                {transactions?.slice(0, 5)?.map((item) => (
                    <TransactionInfoCard
                        key={item._id}
                        title={item.source}
                        icon={item.icon}
                        date={moment(item.date).format("DD MMM YYYY")}
                        amount={item.amount}
                        type="income"
                        hiddenDeleteBtn
                    />
                ))}
            </div>
        </div>
    )
}

export default RecentIncome
