// Professional color palette for consistent theming
const colors = {
  indigo: '6366F1',
  violet: '8B5CF6', 
  pink: 'EC4899',
  amber: 'F59E0B',
  emerald: '10B981',
  cyan: '06B6D4',
  orange: 'F97316',
  lime: '84CC16',
  purple: '9333EA',
  rose: 'F43F5E'
};

// Generate placeholder image URL using dummyimage.com (more reliable)
const generatePlaceholderImage = (width: number, height: number, backgroundColor: string, text?: string) => {
  const baseUrl = `https://dummyimage.com/${width}x${height}/${backgroundColor}/FFFFFF.png`;
  return text ? `${baseUrl}&text=${encodeURIComponent(text)}` : baseUrl;
};

// Reliable placeholder images using placehold.co service
export const PLACEHOLDER_IMAGES = {
  headphones: [
    generatePlaceholderImage(400, 400, colors.indigo, '🎧 Headphones'),
    generatePlaceholderImage(400, 400, colors.violet, '🎧 Premium Audio'),
    generatePlaceholderImage(400, 400, colors.pink, '🎧 Wireless'),
    generatePlaceholderImage(400, 400, colors.amber, '🎧 High Quality'),
  ],
  smartwatch: [
    generatePlaceholderImage(400, 400, colors.emerald, '⌚ Smart Watch'),
    generatePlaceholderImage(400, 400, colors.cyan, '⌚ Fitness Tracker'),
    generatePlaceholderImage(400, 400, colors.orange, '⌚ Health Monitor'),
  ],
  tshirt: [
    generatePlaceholderImage(400, 400, colors.lime, '👕 Organic T-Shirt'),
    generatePlaceholderImage(400, 400, colors.indigo, '👕 Cotton Blend'),
    generatePlaceholderImage(400, 400, colors.violet, '👕 Sustainable'),
  ],
  coffeemaker: [
    generatePlaceholderImage(400, 400, colors.pink, '☕ Coffee Maker'),
    generatePlaceholderImage(400, 400, colors.amber, '☕ Professional'),
    generatePlaceholderImage(400, 400, colors.emerald, '☕ Premium Brew'),
  ],
  shoes: [
    generatePlaceholderImage(400, 400, colors.cyan, '👟 Running Shoes'),
    generatePlaceholderImage(400, 400, colors.orange, '👟 Athletic'),
    generatePlaceholderImage(400, 400, colors.lime, '👟 Comfort'),
  ],
  speaker: [
    generatePlaceholderImage(400, 400, colors.indigo, '🔊 Bluetooth Speaker'),
    generatePlaceholderImage(400, 400, colors.violet, '🔊 Wireless Audio'),
    generatePlaceholderImage(400, 400, colors.pink, '🔊 Portable Sound'),
  ],
};

// Create product-specific images with different styles
export const createProductImage = (productName: string, variant: number = 1) => {
  const colorKeys = Object.keys(colors) as Array<keyof typeof colors>;
  const colorIndex = (productName.charCodeAt(0) + variant) % colorKeys.length;
  const color = colors[colorKeys[colorIndex]];
  
  // Create emoji based on product category
  let emoji = '📦';
  const name = productName.toLowerCase();
  if (name.includes('headphone')) emoji = '🎧';
  else if (name.includes('watch')) emoji = '⌚';
  else if (name.includes('shirt') || name.includes('clothing')) emoji = '👕';
  else if (name.includes('coffee')) emoji = '☕';
  else if (name.includes('shoe')) emoji = '👟';
  else if (name.includes('speaker')) emoji = '🔊';
  
  return generatePlaceholderImage(400, 400, color, `${emoji} ${productName.slice(0, 15)}`);
};