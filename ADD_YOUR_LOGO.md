# How to Add Your Owl Logo

## Quick Steps:

1. **Export your owl logo from your presentation:**
   - Save as PNG or SVG format
   - Recommended size: at least 400x400 pixels
   - Name it: `owl-logo.png` (or `owl-logo.svg`)

2. **Add the image to your website:**
   - Place the file in: `/public/images/owl-logo.png`
   - The full path would be: `/Users/jfs/projects/Merlin/website/public/images/owl-logo.png`

3. **Update the code:**
   - Open `/app/page.tsx`
   - Find lines 19-31
   - Remove the emoji placeholder div (lines 27-31)
   - Uncomment the image tag (lines 20-24)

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