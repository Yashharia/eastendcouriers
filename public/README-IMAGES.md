# Image Setup Instructions

## Using Your Own Van/Delivery Images

If you have your own van delivery images, you can replace the placeholder images:

### Option 1: Use Local Images (Recommended)

1. Create an `images` folder in the `/public` directory:
   ```
   /public/images/
   ```

2. Add your images with descriptive names:
   - `van-hero.jpg` - Main hero banner image
   - `van-delivery-1.jpg` - Service card images
   - `van-delivery-2.jpg`
   - `van-moving.jpg` - Moving services
   - `van-artwork.jpg` - Artwork transport
   - etc.

3. Update the image paths in the code:
   - Homepage: `src/pages/Homepage.jsx`
   - Services: `src/pages/Services.jsx`
   
   Change from:
   ```jsx
   src="https://images.unsplash.com/..."
   ```
   
   To:
   ```jsx
   src="/images/van-hero.jpg"
   ```

### Option 2: Keep Using Placeholder Images

The current setup uses placeholder images from Unsplash. These will work fine for development and can be replaced later.

## Image Recommendations

### Hero Banner Images
- **Size**: 2000px width minimum
- **Aspect Ratio**: 16:9 or 21:9 (wide format)
- **Content**: Delivery van on London streets, courier vehicle, etc.
- **Format**: JPG or WebP (optimized)

### Service Card Images
- **Size**: 400-600px width
- **Aspect Ratio**: 4:3 or 16:9
- **Content**: Various delivery scenarios
- **Format**: JPG or WebP

### Specialist Service Images
- **Size**: 800-1200px width
- **Aspect Ratio**: 16:9
- **Content**: Moving services, artwork transport, etc.
- **Format**: JPG or WebP

## Current Image Usage

All images currently use a van delivery placeholder. To use your own images:

1. Replace images in `/public/images/` folder
2. Update image paths in:
   - `src/pages/Homepage.jsx` (lines with `src="https://images.unsplash.com..."`)
   - `src/pages/Services.jsx` (lines with `src="https://images.unsplash.com..."`)

## Image Alt Text

All images have descriptive alt text for SEO and accessibility. Make sure to update alt text if you change images to match the new content.


