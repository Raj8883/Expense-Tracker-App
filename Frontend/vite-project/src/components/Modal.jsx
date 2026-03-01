import React, { useEffect } from 'react'

const Modal = ({ children, isopen, onClose, title }) => {

    useEffect(() => {
        if (isopen) {
            // Lock scroll when modal opens
            document.body.style.overflow = 'hidden';
        } else {
            // Restore scroll when modal closes
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isopen]);

    if(!isopen) return null;

    return (
        <div className='fixed top-0 left-0 z-50 flex justify-center items-center w-full h-full overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm animate-fadeIn'>
            <div className="relative p-4 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Model content  */}
                <div className="relative bg-white rounded-2xl shadow-2xl transform transition-all duration-300 scale-100">
                    {/* Model header  */}
                    <div className="flex items-center justify-between p-5 md:p-6 border-b border-gray-200">
                        <h3 className="text-xl font-bold text-gray-900">
                            {title}
                        </h3>

                        <button
                            type='button'
                            className='text-gray-400 bg-transparent hover:bg-red-50 hover:text-red-500 rounded-xl text-sm w-10 h-10 inline-flex justify-center items-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95'
                            onClick={onClose}
                        >
                            <svg
                                className='w-4 h-4'
                                aria-hidden='true'
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 14"
                            >
                                <path
                                    stroke='currentColor'
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    strokeWidth='2'
                                    d='m1 1 6 6m0 0 6 6M7 7l-6-6M7 7l-6 6'
                                />
                            </svg>
                        </button>
                    </div>

                    {/* model body  */}
                    <div className='p-5 md:p-6'>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Modal
