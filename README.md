# 3D Gaussian Splatter Simulation

A mobile-friendly 3D Gaussian Splatting viewer built with Three.js. Features touch-optimized controls, dynamic network loading, and support for various splat file formats.

## Features

- **3D Gaussian Splatting**: Real-time rendering of gaussian splat scenes
- **Network Loading**: Automatically loads splat files from CDN/URLs
- **Mobile-Friendly Controls**: Optimized touch controls for mobile devices
- **Multiple Format Support**: .ply, .splat, and .ksplat files
- **Progressive Loading**: Smooth loading experience with progress indicators
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Vercel Ready**: Optimized for easy deployment to Vercel

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Then open your browser to the URL shown in the terminal (typically http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

## Controls

### Desktop
- **Left click + drag**: Rotate the view
- **Right click + drag**: Pan the view
- **Mouse wheel**: Zoom in/out

### Mobile
- **One finger drag**: Rotate the view
- **Two finger drag**: Pan the view
- **Pinch**: Zoom in/out

## Loading Splat Files

### Default Scene

The app automatically loads a default scene (Bonsai) from Hugging Face on startup!

### Method 1: Via Console

After the app loads, open the browser console and use:

```javascript
// Load one of the pre-configured scenes
window.loadSplatFile(splatUrls[0].url)  // Bonsai
window.loadSplatFile(splatUrls[1].url)  // Truck

// Or load any custom URL
window.loadSplatFile('https://your-url.com/scene.splat')
```

### Method 2: Modify main.js

Edit the `splatUrls` array in `main.js` to include your splat file URLs:

```javascript
const splatUrls = [
    {
        name: 'My Scene',
        url: 'https://example.com/my-scene.splat',
        options: {}
    }
];
```

## Where to Get Sample Splat Files

### Free Download Sources

1. **Hugging Face Dataset**
   - URL: https://huggingface.co/datasets/Voxel51/gaussian_splatting
   - Contains real-world scene reconstructions
   - Multiple PLY files at different iteration levels

2. **Steam Studio 3D SCAN STUDIO**
   - URL: https://note.com/steam_studio/n/ne9736d94f162
   - Free 3DGS PLY files for testing
   - Includes compressed and uncompressed formats

3. **Sketchfab**
   - Search for "gaussian splat" models
   - Example: https://sketchfab.com/3d-models/tree-scaniverse-3d-gaussian-splat-ply-6fa62a71aa184963a5082c4436e07920
   - Individual high-quality models

4. **SuperSplat Platform**
   - URL: https://superspl.at
   - Browse and download community splat scenes

5. **Original INRIA Dataset**
   - URL: https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/
   - Standard test datasets including Mip-NeRF360, Tanks & Temples

### Supported File Formats

- `.ply` - Standard point cloud format
- `.splat` - Optimized splat format
- `.ksplat` - Compressed format (smaller file size)

## Technical Details

### Libraries Used

- **Three.js** (^0.170.0) - 3D rendering engine
- **@mkkellogg/gaussian-splats-3d** (^0.4.7) - Gaussian splatting implementation
- **Vite** (^6.0.1) - Build tool and dev server

### Performance Optimization

- Pixel ratio limited to 2x for better mobile performance
- Progressive loading for large splat files
- Damped controls for smooth interactions
- Shared memory disabled for better compatibility

## Project Structure

```
3d-simulation-splatter/
├── index.html          # Main HTML file
├── main.js             # Three.js scene and viewer setup
├── package.json        # Project dependencies
└── README.md          # This file
```

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/3d-simulation-splatter)

#### Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to deploy your project

#### Manual Deployment

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and configure the build settings
5. Click "Deploy"

The `vercel.json` configuration includes necessary CORS headers for loading splat files from external sources.

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari (desktop and iOS)
- Mobile browsers with WebGL support

## Troubleshooting

### Splat file won't load
- Check the file URL is correct and accessible
- Verify the file format is supported (.ply, .splat, .ksplat)
- Check browser console for error messages

### Performance issues on mobile
- Try loading smaller splat files
- Reduce the device pixel ratio in main.js
- Close other browser tabs

### Controls not working
- Ensure you're using the correct gestures
- Try refreshing the page
- Check if touch events are being blocked by other elements

## License

MIT

## Resources

- [GaussianSplats3D Documentation](https://github.com/mkkellogg/GaussianSplats3D)
- [Three.js Documentation](https://threejs.org/docs/)
- [Gaussian Splatting Paper](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/)
