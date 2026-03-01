import React, { useState, useEffect } from 'react'
import { LuPlus } from 'react-icons/lu';
import CustomBarChart from '../Charts/CustomBarChart'
import { prepareIncomeBarChartData } from '../../utils/helper';


const IncomeOverview = ({ transactions, onAddIncome }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareIncomeBarChartData(transactions);
    setChartData(result);
    return () => {
    };
  }, [transactions]);
  return (
    <div className='card'>
      <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4'>
        <div className='flex-1'>
          <h5 className='text-lg md:text-xl font-bold text-gray-800'>Income Overview</h5>
          <p className='text-xs md:text-sm text-gray-500 mt-1 mb-4'>
            Track your earnings over time and analyze your income trends.
          </p>
          <button className='add-btn add-btn-fill' onClick={onAddIncome}>
            <LuPlus className='text-lg' />
            Add Income
          </button>
        </div>

        <div className='w-full lg:w-auto lg:flex-1'>
          <CustomBarChart data={chartData}/>
        </div>
      </div>

    </div>
  )
}

export default IncomeOverview
