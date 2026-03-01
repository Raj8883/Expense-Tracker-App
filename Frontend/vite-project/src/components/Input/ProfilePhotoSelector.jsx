import React, { useRef, useState } from 'react';
import { LuUpload, LuUser } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);

      const preview = URL.createObjectURL(file); // fixed typo
      setPreviewUrl(preview);
    }
  };

  const handleRemove = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click(); // lowercase click
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="w-32 h-32 flex items-center justify-center bg-gradient-to-br from-purple-100 to-violet-100 rounded-full relative border-4 border-white shadow-lg hover:shadow-xl transition-all duration-300">
          <LuUser className="text-5xl text-purple-400" />
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white rounded-full absolute -bottom-1 -right-1 shadow-lg transition-all duration-300 hover:scale-110"
            onClick={onChooseFile}
          >
            <LuUpload className="text-lg" />
          </button>
        </div>
      ) : (
        <div className="relative w-32 h-32 group">
          <img
            src={previewUrl}
            alt="Profile photo"
            className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white w-8 h-8 flex items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 text-sm font-bold"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
