import React, { useState } from 'react';
import EmojiPicker from 'emoji-picker-react';
import { LuImage, LuX } from 'react-icons/lu';

const EmojiPickerPopup = ({ icon, onSelect }) => {
    const [isopen, setIsOpen] = useState(false);
    return (
        <div className='flex flex-col md:flex-row items-start gap-5 mb-6'>
            <div
                className="flex items-center gap-4 cursor-pointer group"
                onClick={() => setIsOpen(true)}
            >
                <div className="relative w-14 h-14 flex items-center justify-center text-3xl bg-gradient-to-br from-purple-50 to-violet-50 hover:from-purple-100 hover:to-violet-100 text-violet-600 rounded-xl border-2 border-purple-200 hover:border-purple-300 transition-all duration-300 group-hover:scale-110">
                    {icon ? (
                        <span className='text-3xl'>{icon}</span>
                    ) : (
                        <LuImage className='text-2xl' />
                    )}
                </div>
                <div>
                    <p className='text-sm font-semibold text-gray-800'>{icon ? "Change Icon" : "Pick Icon"}</p>
                    <p className='text-xs text-gray-500'>Click to select emoji</p>
                </div>
            </div>

            {isopen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
                    <div className="relative bg-white rounded-2xl shadow-2xl p-4" onClick={(e) => e.stopPropagation()}>
                        <button
                            className='absolute -top-3 -right-3 z-20 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 shadow-lg hover:scale-110 transition-all duration-300'
                            onClick={() => setIsOpen(false)}
                        >
                            <LuX className='text-lg' />
                        </button>

                        <EmojiPicker
                            onEmojiClick={(emojiObject) => {
                                onSelect(emojiObject.emoji);
                                setIsOpen(false);
                            }}
                            width={350}
                            height={450}
                            searchPlaceHolder="Search emoji..."
                            previewConfig={{
                                showPreview: true
                            }}
                        />
                    </div>
                </div>
            )}

        </div>
    )
}

export default EmojiPickerPopup
