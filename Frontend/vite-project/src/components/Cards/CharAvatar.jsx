import React from 'react'
import { getInitials } from '../../utils/helper'

const CharAvatar = ({ fullName, width, height, style }) => {
    return (
        <div className={`${width || 'w-12'} ${height || 'h-12'} 
    ${style || ''} 
    flex items-center justify-center rounded-full text-white text-sm md:text-base font-bold bg-gradient-to-br from-purple-500 via-violet-600 to-purple-700 shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 border-2 border-white`}
        >
            {getInitials(fullName || "")}
        </div>
    )
}

export default CharAvatar
