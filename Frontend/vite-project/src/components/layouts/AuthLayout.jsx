import React from 'react'
import CARD_2 from '../../assets/IMAGES/card_2.png'
import { LuTrendingUpDown, LuWallet, LuTrendingUp } from 'react-icons/lu'

const AuthLayout = ({ children }) => {
    return (
        <div className='flex h-screen w-full overflow-hidden'>
            {/* Left Side - Form Section */}
            <div className='w-full md:w-[60%] flex flex-col items-center justify-center px-6 md:px-12 py-8 bg-gradient-to-br from-gray-50 to-purple-50 overflow-y-auto'>
                <div className='w-full max-w-xl'>
                    {/* Logo/Brand */}
                    <div className='mb-8'>
                        <div className='flex items-center gap-3 mb-2'>
                            <div className='w-10 h-10 bg-gradient-to-br from-purple-600 to-violet-600 rounded-xl flex items-center justify-center'>
                                <LuWallet className='text-white text-xl' />
                            </div>
                            <h2 className='text-2xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent'>
                                Expense Tracker
                            </h2>
                        </div>
                        <p className='text-sm text-gray-600 ml-[52px]'>Manage your finances smartly</p>
                    </div>
                    {children}
                </div>
            </div>

            {/* Right Side - Visual Section */}
            <div className="hidden md:flex w-[40%] h-screen bg-gradient-to-br from-purple-600 via-violet-600 to-fuchsia-600 overflow-hidden p-8 relative flex-col justify-between">
                {/* Decorative Shapes */}
                <div className="w-48 h-48 rounded-[40px] bg-white/10 backdrop-blur-sm absolute top-7 -left-10 animate-pulse" />
                <div className="w-56 h-56 rounded-[30px] border-2 border-white/20 absolute top-[30%] -right-16" />
                <div className="w-40 h-40 rounded-full bg-fuchsia-400/30 absolute bottom-20 -left-8 blur-2xl" />
                
                {/* Content */}
                <div className='relative z-10 mt-8'>
                    <h3 className='text-3xl font-bold text-white mb-4'>
                        Track Your Financial Journey
                    </h3>
                    <p className='text-purple-100 text-sm leading-relaxed'>
                        Take control of your finances with powerful insights and easy-to-use tools.
                    </p>
                </div>

                {/* Info Cards */}
                <div className='relative z-10 space-y-4'>
                    <StatusInfoCard
                        icon={<LuTrendingUpDown />}
                        label="Total Balance"
                        value="4,30,000"
                        color='bg-gradient-to-br from-emerald-400 to-emerald-600'
                    />
                    <StatusInfoCard
                        icon={<LuTrendingUp />}
                        label="Monthly Savings"
                        value="85,000"
                        color='bg-gradient-to-br from-blue-400 to-blue-600'
                    />
                </div>

                {/* Chart Image */}
                <img 
                    src={CARD_2} 
                    alt="Financial analytics dashboard"
                    className="w-full max-w-md absolute bottom-8 left-1/2 transform -translate-x-1/2 shadow-2xl shadow-black/30 rounded-xl"
                />
            </div>
        </div>
    )
}

export default AuthLayout

const StatusInfoCard = ({ icon, label, value, color }) => {
    return (
        <div className='flex gap-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105'>
            <div className={`w-12 h-12 flex items-center justify-center text-2xl text-white ${color} rounded-xl shadow-md`}>
                {icon}
            </div>
            <div>
                <h6 className='text-xs text-gray-600 font-medium mb-1'>{label}</h6>
                <span className='text-xl font-bold text-gray-800'>₹{value}</span>
            </div>
        </div>
    )
}
