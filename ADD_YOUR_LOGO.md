# How to Add Your Owl Logo

## Quick Steps:

1. **Save your owl logo image:**
   - Save the image as: `merlin-owl.jpg`
   - Or as PNG: `merlin-owl.png`
   - The image with MERLIN text already included works perfectly

2. **Add the image to your website:**
   - Place the file in: `/public/merlin-owl.jpg`
   - The full path would be: `/Users/jfs/projects/Merlin/website/public/merlin-owl.jpg`

3. **Update the code:**
   - Open `/app/page.tsx`
   - Find lines 25-31 (the placeholder div)
   - Delete the placeholder div
   - Uncomment lines 34-42 (the Image component)

The code to uncomment looks like this:
```jsx
<img
  src="/images/owl-logo.png"
  alt="Merlin Owl Logo"
  className="w-48 h-48 mx-auto animate-float"
/>
```

4. **Save and refresh** - Your logo will now appear!

## Alternative: Use the Logo Directly from URL

If your logo is hosted online, you can use the URL directly:
```jsx
<img
  src="https://your-image-url.com/owl-logo.png"
  alt="Merlin Owl Logo"
  className="w-48 h-48 mx-auto animate-float"
/>
```

## Need Help?

The current page shows a temporary 🦉 emoji placeholder. Once you add your actual logo image, it will look much more professional!