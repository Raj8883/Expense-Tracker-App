import React from 'react'
import {
    LuUtensils,
    LuTrendingUp,
    LuTrendingDown,
    LuTrash2,
    LuPencil,
} from 'react-icons/lu';

const TransactionInfoCard = ({
    title,
    icon,
    date,
    amount,
    type,
    hiddenDeleteBtn,
    onDelete,
    onEdit
}) => {

    const getAmountStyle=()=>
        type==="income" ? "bg-gradient-to-r from-green-50 to-emerald-50 text-green-600" :"bg-gradient-to-r from-red-50 to-rose-50 text-red-600";
    
    const getIconBgStyle=()=>
        type==="income" ? "bg-gradient-to-br from-green-100 to-emerald-100" : "bg-gradient-to-br from-red-100 to-rose-100";

  return (
    <div className='group relative flex items-center gap-3 md:gap-4 mt-2 p-3 md:p-4 rounded-xl hover:shadow-md hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-50/50 transition-all duration-300 border border-transparent hover:border-gray-200'>
        <div className={`w-11 h-11 md:w-12 md:h-12 flex items-center justify-center text-2xl flex-shrink-0 rounded-xl shadow-sm ${getIconBgStyle()}`}>
            {icon ? (
                <span className='text-2xl'>{icon}</span>
            ) : (
                <LuUtensils className='text-gray-600'/>
            )}
        </div>
        <div className='flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-w-0'>
            <div className='min-w-0'>
                <p className='text-sm md:text-base text-gray-800 font-semibold truncate'>{title}</p>
                <p className='text-xs text-gray-500 mt-0.5'>{date}</p>
            </div>

            <div className='flex items-center gap-2 flex-shrink-0'>
                {!hiddenDeleteBtn && (
                    <>
                        <button 
                            className='text-gray-400 hover:text-blue-500 hover:bg-blue-50 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer'
                            onClick={onEdit}
                        >
                            <LuPencil size={18}/>
                        </button>
                        <button 
                            className='text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all cursor-pointer'
                            onClick={onDelete}
                        >
                            <LuTrash2 size={18}/>
                        </button>
                    </>
                )}
                <div className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg font-semibold shadow-sm ${getAmountStyle()}`}>
                    <h6 className='text-xs md:text-sm'>{type === "income" ? "+":"-"} ${amount}</h6>
                    {type === "income" ? <LuTrendingUp className='text-sm md:text-base'/>:<LuTrendingDown className='text-sm md:text-base'/>}
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default TransactionInfoCard
