# Images Directory - Clarks Amer Jaipur Website

This directory contains all the images used in the Clarks Amer Jaipur website.

## Directory Structure

Place your images in this `images/` folder with the following naming conventions:

## Required Images

### 1. Hero Section
- **File:** `hero-bg.jpg` (or any name you prefer)
- **Recommended size:** 1920x1080px or larger
- **Description:** Main hero/landing page background image
- **Update in:** `index.html` line with `.hero::before` background-image property

### 2. About Section
- **File:** `about-hotel.jpg`
- **Recommended size:** 800x600px or larger
- **Description:** Hotel exterior or main building image

### 3. Room Images
- **File:** `room-1.jpg` - Deluxe Room image
- **File:** `room-2.jpg` - Executive Suite image
- **File:** `room-3.jpg` - Presidential Suite image
- **Recommended size:** 800x600px or larger
- **Description:** Images of different room types

### 4. Gallery Images
- **Files:** `gallery-1.jpg` through `gallery-8.jpg` (or more)
- **Recommended size:** 800x600px or larger
- **Description:** Various hotel images for gallery section
- **Categories to organize:**
  - Pool & Spa images
  - Room interiors
  - Dining areas
  - Lobby/exterior shots
  - Event spaces
  - Other amenities

### 5. Additional Images (Optional)
You can add more images with any naming convention. Just update the HTML file to reference them.

## Image Formats Supported
- **JPEG** (.jpg, .jpeg) - Recommended for photos
- **PNG** (.png) - Recommended for images with transparency
- **WebP** (.webp) - Modern format with better compression (if your server supports)

## Image Optimization Tips

1. **File Size:** Keep images under 500KB each for faster loading
2. **Dimensions:** 
   - Hero images: 1920x1080px
   - Room images: 800x600px minimum
   - Gallery images: 800x600px minimum
   - Thumbnails: 400x300px
3. **Compression:** Use tools like TinyPNG, ImageOptim, or Squoosh to compress images
4. **Responsive:** The website uses CSS to make images responsive, so larger images will scale down automatically

## How to Add/Update Images

1. **Replace existing images:** Simply replace the file with the same name
2. **Add new images:** 
   - Add the image file to this directory
   - Update the HTML file (`index.html`) to reference the new image
   - Update the `src` attribute of `<img>` tags

## Example: Adding a New Gallery Image

1. Add your image file: `images/gallery-9.jpg`
2. Open `index.html`
3. Find the gallery section (around line with `id="gallery"`)
4. Add a new gallery item:

```html
<div class="gallery-item" data-category="pool">
    <img src="images/gallery-9.jpg" alt="Your Image Description">
    <div class="gallery-overlay">
        <span class="gallery-title">Your Image Title</span>
    </div>
</div>
```

## Current Image Placeholders

The website currently uses placeholder images from Unsplash as fallbacks. When you upload your actual images, they will automatically replace the placeholders.

To disable fallbacks, remove the `onerror` attributes from `<img>` tags in the HTML.

## Image Categories for Gallery Filtering

When adding gallery images, use these `data-category` values:
- `all` - Shows in all filters
- `rooms` - Room/interior images
- `pool` - Pool and spa images
- `dining` - Restaurant and dining images
- `lobby` - Lobby and exterior images

## Questions?

If you need help adding or organizing images, refer to the main README.md file in the project root.

