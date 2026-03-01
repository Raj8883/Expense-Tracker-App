import React from 'react'
import { LuTrash2 } from 'react-icons/lu'

const DeleteAlert = ({ content, onDelete, onCancel }) => {
    return (
        <div className='text-center'>
            <div className='flex justify-center mb-4'>
                <div className='w-16 h-16 bg-red-100 rounded-full flex items-center justify-center'>
                    <LuTrash2 className='text-3xl text-red-500' />
                </div>
            </div>
            <p className='text-base text-gray-700 mb-6'>{content}</p>
            <div className='flex gap-3 justify-center'>
                <button
                    type="button"
                    className='px-6 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-300 hover:scale-105 active:scale-95'
                    onClick={onCancel}
                >
                    Cancel
                </button>
                <button
                    type="button"
                    className='px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-lg shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 transition-all duration-300 hover:scale-105 active:scale-95'
                    onClick={onDelete}
                >
                    Delete
                </button>
            </div>
        </div>
    )
}

export default DeleteAlert
