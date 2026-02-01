# Logo Setup Instructions

## Adding Your Logo

To add your East End Couriers Ltd logo to the website:

1. **Place your logo file** in the `/public` folder with one of these names:
   - `logo.png` (recommended - PNG with transparency)
   - `logo.svg` (SVG format - best quality)
   - `logo.jpg` (JPEG format)

2. **Recommended logo specifications:**
   - Width: 200-300px
   - Format: PNG with transparent background (preferred) or SVG
   - Colors: Should match your brand (Navy Blue #1e3a8a and Golden Yellow #fbbf24)
   - File size: Under 100KB for optimal loading

3. **The logo will automatically appear** in the header navigation once the file is placed in the `/public` folder.

4. **If the logo doesn't load**, the website will automatically fall back to displaying "East End Couriers Ltd" as text.

## Current Logo Path

The logo is referenced as `/logo.png` in the code. If you use a different filename, update:
- File: `src/components/Layout.jsx`
- Line: Change `src="/logo.png"` to match your filename

## Logo Description

Your logo should feature:
- Compass rose design (yellow outer ring, dark blue center)
- Map outline of East End area
- Text: "EAST END COURIERS" 
- Postal code: "IG1"
- Colors: Dark Navy Blue (#1e3a8a) and Golden Yellow (#fbbf24)


