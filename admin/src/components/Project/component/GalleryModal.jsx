import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const GalleryModal = ({ 
  galleryItem, 
  fileType, 
  isVisible, 
  position,
  onMouseEnter,
  onMouseLeave
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (isVisible && modalRef.current) {
      const modal = modalRef.current;
      const rect = modal.getBoundingClientRect();
      const viewportWidth = window.innerWidth;

      let { x, y } = position;

      // Adjust horizontal position if modal goes outside viewport
      if (x + rect.width / 2 > viewportWidth) {
        x = viewportWidth - rect.width / 2 - 10;
      } else if (x - rect.width / 2 < 0) {
        x = rect.width / 2 + 10;
      }

      // Adjust vertical position if modal goes outside viewport
      if (y - rect.height < 0) {
        y = position.y + 60; // Position below the element instead
      }

      modal.style.left = `${x}px`;
      modal.style.top = `${y}px`;
    }
  }, [isVisible, position]);

  if (!isVisible || !galleryItem) return null;

  const renderMedia = () => {
    if (fileType === "video") {
      return (
        <video
          src={galleryItem.url}
          className="max-w-[300px] max-h-[300px] rounded-lg"
          autoPlay
          loop
        />
      );
    }
    
    return (
      <img
        src={galleryItem.url}
        alt="Gallery preview"
        className="max-w-[300px] max-h-[300px] object-contain rounded-lg"
      />
    );
  };

  return (
    <div
      ref={modalRef}
      className={`fixed z-50 bg-white border border-gray-300 rounded-xl shadow-xl p-1 transition-all duration-200 ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{
        transform: 'translate(-50%, -100%)', // Center horizontally, position above cursor
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      
      
      <div className="flex justify-center items-center bg-gray-50 rounded-md">
        {renderMedia()}
      </div>
    </div>
  );
};

export default GalleryModal;
