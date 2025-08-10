// Utility functions for handling product images using placehold.co

export const generatePlaceholderImage = (
  width: number = 400,
  height: number = 400,
  text: string = 'Product Image',
  bgColor: string = '6366F1'
): string => {
  const baseUrl = `https://dummyimage.com/${width}x${height}/${bgColor}/FFFFFF.png`;
  return `${baseUrl}&text=${encodeURIComponent(text)}`;
};

export const getProductImageSrc = (originalSrc: string, productName: string, index: number = 0): string => {
  // If original source is provided, return it
  if (originalSrc && originalSrc !== '/images/placeholder-product.jpg') {
    return originalSrc;
  }
  
  // Generate a colored placeholder based on product name
  const colors = [
    '6366F1', // Indigo
    '8B5CF6', // Violet  
    'EC4899', // Pink
    'F59E0B', // Amber
    '10B981', // Emerald
    '06B6D4', // Cyan
    'F97316', // Orange
    '84CC16', // Lime
  ];
  
  const colorIndex = (productName.charCodeAt(0) + index) % colors.length;
  const bgColor = colors[colorIndex];
  
  return generatePlaceholderImage(
    400, 
    400, 
    productName.slice(0, 20), 
    bgColor
  );
};

export const createProductImages = (productName: string, count: number = 4): string[] => {
  const images: string[] = [];
  
  for (let i = 0; i < count; i++) {
    images.push(getProductImageSrc('', productName, i));
  }
  
  return images;
};