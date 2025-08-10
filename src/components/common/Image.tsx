import React, { useState } from 'react';

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  aspectRatio?: 'square' | 'wide' | 'tall';
}

const Image: React.FC<ImageProps> = ({ 
  src, 
  alt, 
  className = '', 
  fallbackText,
  aspectRatio = 'square'
}) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  const getFallbackImage = () => {
    const text = fallbackText || alt || 'Product Image';
    const encodedText = encodeURIComponent(text.slice(0, 30));
    return `https://via.placeholder.com/400x400/6366F1/FFFFFF?text=${encodedText}`;
  };

  const aspectRatioClass = {
    square: 'aspect-w-1 aspect-h-1',
    wide: 'aspect-w-16 aspect-h-9',
    tall: 'aspect-w-3 aspect-h-4'
  }[aspectRatio];

  return (
    <div className={`relative bg-gray-100 ${aspectRatioClass} ${className}`}>
      {isLoading && !imageError && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      )}
      
      <img
        src={imageError ? getFallbackImage() : src}
        alt={alt}
        className="w-full h-full object-cover"
        onLoad={handleImageLoad}
        onError={handleImageError}
        style={{ display: isLoading ? 'none' : 'block' }}
      />
    </div>
  );
};

export default Image;