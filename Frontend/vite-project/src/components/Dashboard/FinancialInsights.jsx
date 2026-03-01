import React from 'react'
import { LuTrendingUp, LuTrendingDown, LuX, LuArrowRight } from 'react-icons/lu'

const FinancialInsights = ({ totalIncome, totalExpense, totalBalance }) => {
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

    // Generate personalized recommendations
    const getRecommendations = () => {
        const recommendations = [];

        if (totalIncome === 0 && totalExpense === 0) {
            return [
                { icon: <LuArrowRight size={18} />, text: 'Start by adding your first income source' },
                { icon: <LuTrendingUp size={18} />, text: 'Track your daily expenses to understand spending habits' },
                { icon: <LuArrowRight size={18} />, text: 'Set monthly budget goals for better financial control' }
            ];
        }

        if (expenseRatio > 100) {
            recommendations.push(
                { icon: <LuX size={18} />, text: 'Your expenses exceed income! Reduce spending immediately' },
                { icon: <LuArrowRight size={18} />, text: 'Review and cut non-essential expenses' },
                { icon: <LuTrendingUp size={18} />, text: 'Consider additional income sources' }
            );
        } else if (expenseRatio > 80) {
            recommendations.push(
                { icon: <LuTrendingDown size={18} />, text: `You're spending ${expenseRatio}% of your income - reduce expenses` },
                { icon: <LuArrowRight size={18} />, text: 'Try to save at least 20% of your income monthly' },
                { icon: <LuTrendingUp size={18} />, text: 'Create a budget plan to control spending' }
            );
        } else if (savingsRate >= 20) {
            recommendations.push(
                { icon: <LuTrendingUp size={18} />, text: `Excellent! You're saving ${savingsRate}% of your income` },
                { icon: <LuTrendingUp size={18} />, text: 'Consider investing your savings for better returns' },
                { icon: <LuArrowRight size={18} />, text: 'Maintain this healthy financial habit!' }
            );
        } else if (savingsRate >= 10) {
            recommendations.push(
                { icon: <LuTrendingUp size={18} />, text: `Good progress! Saving ${savingsRate}% of income` },
                { icon: <LuArrowRight size={18} />, text: 'Try to increase savings to 20% for optimal financial health' },
                { icon: <LuTrendingUp size={18} />, text: 'Review expenses to find more saving opportunities' }
            );
        } else {
            recommendations.push(
                { icon: <LuArrowRight size={18} />, text: `Currently saving ${savingsRate}% - aim for at least 10%` },
                { icon: <LuArrowRight size={18} />, text: 'Identify and reduce unnecessary expenses' },
                { icon: <LuTrendingUp size={18} />, text: 'Set up automatic savings from each income' }
            );
        }

        return recommendations;
    };

    const status = getFinancialStatus();
    const recommendations = getRecommendations();

    return (
        <div>
            {/* Financial Status Card */}
            <div className={`${status.bgColor} border-2 ${status.borderColor} rounded-xl p-4 mb-4 transition-all duration-300 hover:shadow-md`}>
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

            {/* Recommendations */}
            <div className='space-y-3'>
                <h6 className='text-sm font-semibold text-gray-700 mb-2'>💡 Personalized Recommendations</h6>
                {recommendations.map((rec, index) => (
                    <div 
                        key={index}
                        className='flex items-start gap-3 p-3 bg-gradient-to-r from-gray-50 to-gray-50/50 hover:from-blue-50 hover:to-blue-50/50 rounded-lg border border-gray-200/50 hover:border-blue-200 transition-all duration-300 group'
                    >
                        <div className='text-gray-600 group-hover:text-blue-600 transition-colors mt-0.5 flex-shrink-0'>
                            {rec.icon}
                        </div>
                        <p className='text-sm text-gray-700 leading-relaxed'>{rec.text}</p>
                    </div>
                ))}
            </div>

            {/* Quick Financial Tips */}
            <div className='mt-4 p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg border border-purple-200/50'>
                <p className='text-xs font-semibold text-purple-800 mb-1'>💰 Quick Tip</p>
                <p className='text-xs text-gray-700 leading-relaxed'>
                    {expenseRatio > 80 
                        ? "Follow the 50/30/20 rule: 50% needs, 30% wants, 20% savings for balanced finances."
                        : savingsRate >= 20
                        ? "Your savings are excellent! Consider diversifying into emergency funds and investments."
                        : "Start small - even saving $5-10 daily adds up to significant savings over time."}
                </p>
            </div>
        </div>
    );
};

export default FinancialInsights;
