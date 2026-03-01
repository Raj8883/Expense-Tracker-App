import React from 'react'

const InfoCard = ({
  icon,
  label,
  value,
  color
}) => {
  return (
    <div className='flex flex-col sm:flex-row items-start sm:items-center gap-3 md:gap-4 bg-white p-4 md:p-6 rounded-2xl shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl hover:shadow-gray-200/60 hover:-translate-y-1 transition-all duration-300'>
      <div className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center text-2xl md:text-[26px] text-white ${color} rounded-xl md:rounded-2xl shadow-lg flex-shrink-0 transform hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div className='flex-1 min-w-0'>
        <h6 className='text-xs md:text-sm text-gray-500 font-medium mb-1 uppercase tracking-wide'>{label}</h6>
        <span className='text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 block'>${value}</span>
      </div>
    </div>
  )
}

export default InfoCard
