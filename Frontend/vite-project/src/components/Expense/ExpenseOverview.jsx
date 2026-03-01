import React, { useState, useEffect } from 'react'
import { LuPlus } from 'react-icons/lu';
import { prepareExpenseLineChartCharData } from '../../utils/helper';
import CustomLineChart from '../Charts/CustomLineChart';

const ExpenseOverview = ({ transactions, onAddExpense }) => {

    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const result = prepareExpenseLineChartCharData(transactions);
        setChartData(result);
        return () => {

        };
    }, [transactions]);

    return (
        <div className='card'>
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                <div className="flex-1">
                    <h5 className='text-lg md:text-xl font-bold text-gray-800'>Expense Overview</h5>
                    <p className="text-xs md:text-sm text-gray-500 mt-1 mb-4">
                        Track your spending trends over time and gain insights into where your money goes.
                    </p>
                    <button className='add-btn add-btn-fill' onClick={onAddExpense}>
                        <LuPlus className="text-lg" />
                        Add Expense
                    </button>
                </div>

                <div className="w-full lg:w-auto lg:flex-1">
                    <CustomLineChart data={chartData}/>
                </div>
            </div>
        </div>
    )
}

export default ExpenseOverview
