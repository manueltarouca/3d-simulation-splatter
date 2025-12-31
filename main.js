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

// Sample splat files to load
// You can replace these URLs with your own splat files
const splatUrls = [
    // Example: Using a publicly available sample (you'll need to add actual URLs)
    // For now, we'll create a helper function to load custom files
];

// Function to load a splat file
async function loadSplatFile(url, options = {}) {
    try {
        loadingElement.style.display = 'block';

        await viewer.addSplatScene(url, {
            progressiveLoad: true,
            rotation: options.rotation || [0, 0, 0, 1],
            position: options.position || [0, 0, 0],
            scale: options.scale || [1, 1, 1],
            ...options
        });

        loadingElement.style.display = 'none';
        console.log('Splat scene loaded successfully');
    } catch (error) {
        console.error('Error loading splat file:', error);
        loadingElement.innerHTML = `
            <div class="spinner"></div>
            <div>Error loading scene: ${error.message}</div>
            <div style="font-size: 12px; margin-top: 10px;">
                Please check the console for more details.
            </div>
        `;
    }
}

// Add a sample scene (placeholder cube) until real splat is loaded
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({
    color: 0x00ff00,
    wireframe: true
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Hide loading initially for the placeholder scene
setTimeout(() => {
    loadingElement.style.display = 'none';
}, 1000);

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate the placeholder cube
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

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

// Export functions for external use
window.loadSplatFile = loadSplatFile;

// Log instructions
console.log(`
3D Gaussian Splatter Simulation Ready!

To load a splat file, use:
  window.loadSplatFile('path/to/file.ply')

Sample splat files can be downloaded from:
- Hugging Face: https://huggingface.co/datasets/Voxel51/gaussian_splatting
- Steam Studio: https://note.com/steam_studio/n/ne9736d94f162
- Sketchfab: Search for "gaussian splat" models

Supported formats: .ply, .splat, .ksplat
`);
