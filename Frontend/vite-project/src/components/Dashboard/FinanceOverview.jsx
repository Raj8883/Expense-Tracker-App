import React from 'react'
import CustomePieChart from '../Charts/CustomePieChart'
import { LuTrendingUp, LuTrendingDown, LuX, LuArrowRight } from 'react-icons/lu'

const COLORS=["#875C5C","#FA2C37","#FF6900"];

const FinanceOverview = ({totalBalance, totalIncome, totalExpense, onViewInsights}) => {

    // Calculate key metrics for insights
    const savingsRate = totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : 0;
    const expenseRatio = totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : 0;
    
    // Determine financial health status
    const getFinancialStatus = () => {
        if (totalIncome === 0 && totalExpense === 0) {
            return {
                status: 'Getting Started',
                icon: <LuArrowRight className="text-blue-500" size={20} />,
                bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
                borderColor: 'border-blue-200'
            };
        }

        if (expenseRatio > 100) {
            return {
                status: 'Critical - Overspending',
                icon: <LuX className="text-red-500" size={20} />,
                bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
                borderColor: 'border-red-200'
            };
        }

        if (expenseRatio > 80) {
            return {
                status: 'Warning - High Expenses',
                icon: <LuTrendingDown className="text-orange-500" size={20} />,
                bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
                borderColor: 'border-orange-200'
            };
        }

        if (savingsRate >= 20) {
            return {
                status: 'Excellent - Great Savings!',
                icon: <LuTrendingUp className="text-green-500" size={20} />,
                bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
                borderColor: 'border-green-200'
            };
        }

        if (savingsRate >= 10) {
            return {
                status: 'Good - On Track',
                icon: <LuTrendingUp className="text-emerald-500" size={20} />,
                bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
                borderColor: 'border-emerald-200'
            };
        }

        return {
            status: 'Fair - Needs Improvement',
            icon: <LuArrowRight className="text-yellow-600" size={20} />,
            bgColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
            borderColor: 'border-yellow-200'
        };
    };

    const balancedata = [
            {name:"Total Balance",amount:totalBalance},
            {name:"Total Expenses",amount:totalExpense},
            {name:"Total Income",amount:totalIncome}
        ];

    const status = getFinancialStatus();

  return (
    <div className='card'>
      <div className='flex items-center justify-between mb-4'>
        <div>
          <h5 className='text-lg md:text-xl font-bold text-gray-800'>Financial Overview</h5>
          <p className='text-xs text-gray-500 mt-0.5'>Complete financial breakdown & insights</p>
        </div>
      </div>

      <CustomePieChart 
      data={balancedata}
      label="Total Balance"
      totalAmount={`$${totalBalance}`}
      colors={COLORS}
      showTextAnchor
      />

      {/* Financial Insights Section */}
      <div className='mt-6 pt-4 border-t border-gray-200'>
        <div className='flex items-center justify-between mb-3'>
          <h6 className='text-sm font-semibold text-gray-700'>💡 Financial Health</h6>
          {onViewInsights && (
            <button 
              onClick={onViewInsights}
              className='text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 hover:gap-2 transition-all'
            >
              View Full Analysis
              <LuArrowRight size={14} />
            </button>
          )}
        </div>

        {/* Status Badge */}
        <div className={`${status.bgColor} border-2 ${status.borderColor} rounded-lg p-3 mb-3 transition-all duration-300 hover:shadow-md cursor-pointer`}
             onClick={onViewInsights}>
          <div className='flex items-center gap-2'>
            {status.icon}
            <div>
              <p className='font-bold text-gray-800 text-sm'>{status.status}</p>
              <p className='text-xs text-gray-600'>Click for personalized insights</p>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className='grid grid-cols-2 gap-2'>
          <div className='bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-2.5 border border-gray-200'>
            <p className='text-xs text-gray-600 mb-0.5'>Savings Rate</p>
            <p className='text-base font-bold text-gray-800'>{savingsRate}%</p>
          </div>
          <div className='bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-2.5 border border-gray-200'>
            <p className='text-xs text-gray-600 mb-0.5'>Expense Ratio</p>
            <p className='text-base font-bold text-gray-800'>{expenseRatio}%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FinanceOverview
