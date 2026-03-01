import React from 'react'
import { LuTrendingUp, LuTrendingDown, LuX, LuArrowRight } from 'react-icons/lu'

const FinancialInsightsPreview = ({ totalIncome, totalExpense, totalBalance, onViewFull }) => {
    // Calculate key metrics
    const savingsRate = totalIncome > 0 ? ((totalBalance / totalIncome) * 100).toFixed(1) : 0;
    const expenseRatio = totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : 0;
    
    // Determine financial health status
    const getFinancialStatus = () => {
        if (totalIncome === 0 && totalExpense === 0) {
            return {
                status: 'Getting Started',
                color: 'blue',
                icon: <LuArrowRight className="text-blue-500" size={24} />,
                bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
                borderColor: 'border-blue-200'
            };
        }

        if (expenseRatio > 100) {
            return {
                status: 'Critical - Overspending',
                color: 'red',
                icon: <LuX className="text-red-500" size={24} />,
                bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
                borderColor: 'border-red-200'
            };
        }

        if (expenseRatio > 80) {
            return {
                status: 'Warning - High Expenses',
                color: 'orange',
                icon: <LuTrendingDown className="text-orange-500" size={24} />,
                bgColor: 'bg-gradient-to-br from-orange-50 to-orange-100',
                borderColor: 'border-orange-200'
            };
        }

        if (savingsRate >= 20) {
            return {
                status: 'Excellent - Great Savings!',
                color: 'green',
                icon: <LuTrendingUp className="text-green-500" size={24} />,
                bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
                borderColor: 'border-green-200'
            };
        }

        if (savingsRate >= 10) {
            return {
                status: 'Good - On Track',
                color: 'emerald',
                icon: <LuTrendingUp className="text-emerald-500" size={24} />,
                bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
                borderColor: 'border-emerald-200'
            };
        }

        return {
            status: 'Fair - Needs Improvement',
            color: 'yellow',
            icon: <LuArrowRight className="text-yellow-600" size={24} />,
            bgColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
            borderColor: 'border-yellow-200'
        };
    };

    const status = getFinancialStatus();

    return (
        <div className='card cursor-pointer hover:shadow-lg transition-all duration-300' onClick={onViewFull}>
            <div className='flex items-center justify-between mb-4'>
                <div>
                    <h5 className='text-lg md:text-xl font-bold text-gray-800'>Financial Insights</h5>
                    <p className='text-xs text-gray-500 mt-0.5'>AI-powered financial guidance</p>
                </div>
                <LuArrowRight className='text-gray-400' size={20} />
            </div>

            {/* Financial Status Card */}
            <div className={`${status.bgColor} border-2 ${status.borderColor} rounded-xl p-4 transition-all duration-300`}>
                <div className='flex items-center gap-3 mb-3'>
                    {status.icon}
                    <div>
                        <h6 className='font-bold text-gray-800 text-base'>{status.status}</h6>
                        <p className='text-xs text-gray-600'>Overall Financial Health</p>
                    </div>
                </div>

                {/* Key Metrics */}
                <div className='grid grid-cols-2 gap-3 mt-3'>
                    <div className='bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50'>
                        <p className='text-xs text-gray-600 mb-1'>Savings Rate</p>
                        <p className='text-lg font-bold text-gray-800'>{savingsRate}%</p>
                    </div>
                    <div className='bg-white/60 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50'>
                        <p className='text-xs text-gray-600 mb-1'>Expense Ratio</p>
                        <p className='text-lg font-bold text-gray-800'>{expenseRatio}%</p>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div className='mt-4 text-center'>
                <p className='text-sm text-blue-600 font-semibold flex items-center justify-center gap-2 hover:gap-3 transition-all'>
                    View Full Insights & Recommendations
                    <LuArrowRight size={16} />
                </p>
            </div>
        </div>
    );
};

export default FinancialInsightsPreview;
