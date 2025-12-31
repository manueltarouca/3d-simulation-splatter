import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import * as GaussianSplats3D from '@mkkellogg/gaussian-splats-3d';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x111111);

// Camera setup
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 1, 5);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio for mobile performance
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Mobile-friendly OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 1;
controls.maxDistance = 50;
controls.touches = {
    ONE: THREE.TOUCH.ROTATE,
    TWO: THREE.TOUCH.DOLLY_PAN
};
controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: THREE.MOUSE.DOLLY,
    RIGHT: THREE.MOUSE.PAN
};

// Add ambient lighting for reference objects
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

// Loading manager
const loadingElement = document.getElementById('loading');

// Gaussian Splat Viewer setup
const viewer = new GaussianSplats3D.Viewer({
    cameraUp: [0, 1, 0],
    initialCameraPosition: [0, 1, 5],
    initialCameraLookAt: [0, 0, 0],
    sharedMemoryForWorkers: false,
    renderer: renderer,
    camera: camera,
    useBuiltInControls: false, // We'll use our own OrbitControls
    scene: scene
});

// Sample splat files to load from network
const splatUrls = [
    {
        name: 'Bonsai',
        url: 'https://huggingface.co/datasets/dylanebert/3dgs/resolve/main/bonsai/bonsai-7k.splat',
        options: {}
    },
    {
        name: 'Truck',
        url: 'https://cdn.glitch.me/7eb34fc5-dc2f-4b3b-afc1-8eb4a88210ba/truck.splat',
        options: {}
    }
];

// Track loaded scenes
let loadedScenes = [];

// Function to load a splat file
async function loadSplatFile(url, options = {}) {
    try {
        loadingElement.style.display = 'block';
        loadingElement.innerHTML = `
            <div class="spinner"></div>
            <div>Loading Gaussian Splat Scene...</div>
            <div style="font-size: 12px; margin-top: 5px;">
                This may take a moment depending on file size
            </div>
        `;

        const sceneOptions = {
            progressiveLoad: true,
            rotation: options.rotation || [0, 0, 0, 1],
            position: options.position || [0, 0, 0],
            scale: options.scale || [1, 1, 1],
            ...options
        };

        const loadedScene = await viewer.addSplatScene(url, sceneOptions);
        loadedScenes.push(loadedScene);

        loadingElement.style.display = 'none';
        console.log('Splat scene loaded successfully from:', url);

        return loadedScene;
    } catch (error) {
        console.error('Error loading splat file:', error);
        loadingElement.innerHTML = `
            <div style="color: #ff6b6b;">Error loading scene</div>
            <div style="font-size: 12px; margin-top: 10px;">
                ${error.message}
            </div>
            <div style="font-size: 10px; margin-top: 10px;">
                Check console for details or try another file
            </div>
        `;
    }
}

// Load default scene on startup
async function loadDefaultScene() {
    try {
        // Load the first sample splat file (Bonsai)
        const defaultSplat = splatUrls[0];
        console.log(`Loading default scene: ${defaultSplat.name}...`);
        await loadSplatFile(defaultSplat.url, defaultSplat.options);
    } catch (error) {
        console.error('Failed to load default scene:', error);
        loadingElement.innerHTML = `
            <div style="color: #ffa500;">No default scene loaded</div>
            <div style="font-size: 12px; margin-top: 10px;">
                Use window.loadSplatFile(url) to load a scene
            </div>
        `;
    }
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Update controls
    controls.update();

    // Update viewer
    viewer.update();
    viewer.render();
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Prevent default touch behaviors on iOS
document.body.addEventListener('touchmove', (e) => {
    e.preventDefault();
}, { passive: false });

// Start animation loop
viewer.start();
animate();

// Load default scene from network
loadDefaultScene();

// Export functions for external use
window.loadSplatFile = loadSplatFile;
window.splatUrls = splatUrls;

// Log instructions
console.log(`
3D Gaussian Splatter Simulation Ready!

Loading default scene from network...

Available sample scenes:
${splatUrls.map((s, i) => `  ${i + 1}. ${s.name}: window.loadSplatFile(splatUrls[${i}].url)`).join('\n')}

To load a custom splat file, use:
  window.loadSplatFile('https://your-url.com/file.splat')

More sample files:
- Hugging Face: https://huggingface.co/datasets/Voxel51/gaussian_splatting
- Hugging Face 3DGS: https://huggingface.co/datasets/dylanebert/3dgs
- Glitch CDN samples: https://cdn.glitch.me/

Supported formats: .ply, .splat, .ksplat
`);
