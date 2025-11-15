import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0a1a);
scene.fog = new THREE.Fog(0x0a0a1a, 10, 50);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 8);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight1 = new THREE.PointLight(0x667eea, 2, 50);
pointLight1.position.set(10, 10, 10);
scene.add(pointLight1);

const pointLight2 = new THREE.PointLight(0x764ba2, 2, 50);
pointLight2.position.set(-10, -10, 10);
scene.add(pointLight2);

// Particle system for background
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 1000;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 100;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x667eea,
    transparent: true,
    opacity: 0.8
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Text creation helper
function createTextPlane(text, fontSize = 0.5, color = 0xffffff, maxWidth = 8) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 2048;
    canvas.height = 512;
    
    context.fillStyle = 'transparent';
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    context.font = `bold ${fontSize * 100}px Arial`;
    context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    
    const words = text.split(' ');
    let lines = [];
    let currentLine = words[0];
    
    for (let i = 1; i < words.length; i++) {
        const testLine = currentLine + ' ' + words[i];
        const metrics = context.measureText(testLine);
        if (metrics.width > canvas.width * 0.9) {
            lines.push(currentLine);
            currentLine = words[i];
        } else {
            currentLine = testLine;
        }
    }
    lines.push(currentLine);
    
    const lineHeight = fontSize * 120;
    const startY = (canvas.height - (lines.length - 1) * lineHeight) / 2;
    
    lines.forEach((line, index) => {
        context.fillText(line, canvas.width / 2, startY + index * lineHeight);
    });
    
    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide
    });
    
    const geometry = new THREE.PlaneGeometry(maxWidth, maxWidth * 0.25);
    const mesh = new THREE.Mesh(geometry, material);
    
    return mesh;
}

// Create 3D objects for slides
function createIoTDevice() {
    const group = new THREE.Group();
    
    // Main body
    const bodyGeometry = new THREE.BoxGeometry(1, 0.6, 0.3);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x667eea,
        metalness: 0.5,
        roughness: 0.3
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    group.add(body);
    
    // Antenna
    const antennaGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8);
    const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.set(0.3, 0.55, 0);
    group.add(antenna);
    
    // LED indicator
    const ledGeometry = new THREE.SphereGeometry(0.05, 16, 16);
    const ledMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x00ff00,
        emissive: 0x00ff00,
        emissiveIntensity: 0.5
    });
    const led = new THREE.Mesh(ledGeometry, ledMaterial);
    led.position.set(-0.3, 0.2, 0.16);
    group.add(led);
    
    return group;
}

function createDatabase() {
    const group = new THREE.Group();
    
    for (let i = 0; i < 3; i++) {
        const cylinderGeometry = new THREE.CylinderGeometry(0.8, 0.8, 0.3, 32);
        const cylinderMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x764ba2,
            metalness: 0.6,
            roughness: 0.2
        });
        const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
        cylinder.position.y = i * 0.4 - 0.4;
        group.add(cylinder);
    }
    
    return group;
}

function createCloud() {
    const group = new THREE.Group();
    
    const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const sphereMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x87ceeb,
        metalness: 0.3,
        roughness: 0.7
    });
    
    const positions = [
        { x: 0, y: 0, z: 0, scale: 1.2 },
        { x: -0.6, y: 0.1, z: 0, scale: 0.8 },
        { x: 0.6, y: 0.1, z: 0, scale: 0.8 },
        { x: -0.3, y: -0.3, z: 0, scale: 0.7 },
        { x: 0.3, y: -0.3, z: 0, scale: 0.7 }
    ];
    
    positions.forEach(pos => {
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.position.set(pos.x, pos.y, pos.z);
        sphere.scale.setScalar(pos.scale);
        group.add(sphere);
    });
    
    return group;
}

function createEdgeDevice() {
    const group = new THREE.Group();
    
    const boxGeometry = new THREE.BoxGeometry(1.2, 0.8, 0.4);
    const boxMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xff6b6b,
        metalness: 0.5,
        roughness: 0.3
    });
    const box = new THREE.Mesh(boxGeometry, boxMaterial);
    group.add(box);
    
    // Add some details
    for (let i = 0; i < 4; i++) {
        const detailGeometry = new THREE.BoxGeometry(0.15, 0.15, 0.05);
        const detailMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
        const detail = new THREE.Mesh(detailGeometry, detailMaterial);
        detail.position.set((i - 1.5) * 0.25, 0, 0.23);
        group.add(detail);
    }
    
    return group;
}

function createSecurityShield() {
    const group = new THREE.Group();
    
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 1);
    shieldShape.lineTo(0.7, 0.5);
    shieldShape.lineTo(0.7, -0.5);
    shieldShape.lineTo(0, -1);
    shieldShape.lineTo(-0.7, -0.5);
    shieldShape.lineTo(-0.7, 0.5);
    shieldShape.lineTo(0, 1);
    
    const extrudeSettings = {
        depth: 0.2,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 3
    };
    
    const geometry = new THREE.ExtrudeGeometry(shieldShape, extrudeSettings);
    const material = new THREE.MeshStandardMaterial({ 
        color: 0x4ecdc4,
        metalness: 0.7,
        roughness: 0.2
    });
    const shield = new THREE.Mesh(geometry, material);
    shield.position.z = -0.1;
    group.add(shield);
    
    // Add lock symbol
    const lockGeometry = new THREE.TorusGeometry(0.2, 0.05, 16, 32, Math.PI);
    const lockMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700 });
    const lock = new THREE.Mesh(lockGeometry, lockMaterial);
    lock.position.set(0, 0.1, 0.15);
    lock.rotation.x = Math.PI;
    group.add(lock);
    
    const lockBodyGeometry = new THREE.BoxGeometry(0.3, 0.3, 0.1);
    const lockBody = new THREE.Mesh(lockBodyGeometry, lockMaterial);
    lockBody.position.set(0, -0.1, 0.15);
    group.add(lockBody);
    
    return group;
}

// Slide definitions
const slides = [
    {
        title: "Stockage des données IoT",
        subtitle: "Internet des Objets et Gestion des Données",
        position: { x: 0, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            const device = createIoTDevice();
            device.position.set(-2, -1.5, 0);
            group.add(device);
            
            const device2 = createIoTDevice();
            device2.position.set(2, -1.5, 0);
            device2.rotation.y = Math.PI / 4;
            group.add(device2);
            
            return group;
        }
    },
    {
        title: "Collecte des Données",
        subtitle: "Capteurs et dispositifs IoT génèrent des données en continu",
        position: { x: 15, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            for (let i = 0; i < 5; i++) {
                const device = createIoTDevice();
                const angle = (i / 5) * Math.PI * 2;
                device.position.set(Math.cos(angle) * 2, Math.sin(angle) * 2, 0);
                device.rotation.z = angle;
                device.scale.setScalar(0.6);
                group.add(device);
            }
            
            return group;
        }
    },
    {
        title: "Types de Stockage",
        subtitle: "Bases de données relationnelles, NoSQL, Time-series",
        position: { x: 30, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            const db1 = createDatabase();
            db1.position.set(-2.5, -1.5, 0);
            db1.scale.setScalar(0.8);
            group.add(db1);
            
            const db2 = createDatabase();
            db2.position.set(0, -1.5, 0);
            db2.scale.setScalar(0.8);
            group.add(db2);
            
            const db3 = createDatabase();
            db3.position.set(2.5, -1.5, 0);
            db3.scale.setScalar(0.8);
            group.add(db3);
            
            return group;
        }
    },
    {
        title: "Stockage Cloud",
        subtitle: "Scalabilité, accessibilité et analyse en temps réel",
        position: { x: 45, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            const cloud = createCloud();
            cloud.position.set(0, -1, 0);
            cloud.scale.setScalar(1.5);
            group.add(cloud);
            
            return group;
        }
    },
    {
        title: "Edge Computing",
        subtitle: "Traitement local pour réduire la latence",
        position: { x: 60, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            const edge = createEdgeDevice();
            edge.position.set(0, -1.5, 0);
            group.add(edge);
            
            const device1 = createIoTDevice();
            device1.position.set(-2, -1.5, 0);
            device1.scale.setScalar(0.5);
            group.add(device1);
            
            const device2 = createIoTDevice();
            device2.position.set(2, -1.5, 0);
            device2.scale.setScalar(0.5);
            group.add(device2);
            
            return group;
        }
    },
    {
        title: "Sécurité des Données",
        subtitle: "Chiffrement, authentification et contrôle d'accès",
        position: { x: 75, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            const shield = createSecurityShield();
            shield.position.set(0, -1.5, 0);
            shield.scale.setScalar(1.2);
            group.add(shield);
            
            return group;
        }
    },
    {
        title: "Conclusion",
        subtitle: "L'avenir du stockage IoT: Hybride, sécurisé et intelligent",
        position: { x: 90, y: 0, z: 0 },
        createObjects: () => {
            const group = new THREE.Group();
            
            const cloud = createCloud();
            cloud.position.set(-2, -1.5, 0);
            cloud.scale.setScalar(0.8);
            group.add(cloud);
            
            const edge = createEdgeDevice();
            edge.position.set(2, -1.5, 0);
            edge.scale.setScalar(0.6);
            group.add(edge);
            
            const shield = createSecurityShield();
            shield.position.set(0, -2.5, 0);
            shield.scale.setScalar(0.6);
            group.add(shield);
            
            return group;
        }
    }
];

// Create all slides
const slideGroups = [];
slides.forEach((slide, index) => {
    const group = new THREE.Group();
    group.position.set(slide.position.x, slide.position.y, slide.position.z);
    
    // Title
    const title = createTextPlane(slide.title, 0.8, 0xffffff);
    title.position.y = 2;
    group.add(title);
    
    // Subtitle
    const subtitle = createTextPlane(slide.subtitle, 0.4, 0xaaaaaa);
    subtitle.position.y = 1;
    group.add(subtitle);
    
    // 3D objects
    const objects = slide.createObjects();
    group.add(objects);
    
    scene.add(group);
    slideGroups.push({ group, objects });
});

// Navigation
let currentSlide = 0;
const totalSlides = slides.length;

function updateSlideCounter() {
    document.getElementById('slide-counter').textContent = `${currentSlide + 1} / ${totalSlides}`;
    document.getElementById('prev-btn').disabled = currentSlide === 0;
    document.getElementById('next-btn').disabled = currentSlide === totalSlides - 1;
}

function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    currentSlide = index;
    updateSlideCounter();
}

document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentSlide > 0) goToSlide(currentSlide - 1);
});

document.getElementById('next-btn').addEventListener('click', () => {
    if (currentSlide < totalSlides - 1) goToSlide(currentSlide + 1);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
});

// Animation
let targetCameraX = 0;
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    
    // Smooth camera movement
    targetCameraX = slides[currentSlide].position.x;
    camera.position.x += (targetCameraX - camera.position.x) * 0.05;
    
    // Rotate 3D objects
    slideGroups.forEach((slideGroup, index) => {
        if (slideGroup.objects) {
            slideGroup.objects.rotation.y = elapsedTime * 0.5;
        }
    });
    
    // Animate particles
    particlesMesh.rotation.y = elapsedTime * 0.05;
    
    // Animate lights
    pointLight1.position.x = Math.sin(elapsedTime) * 10;
    pointLight1.position.z = Math.cos(elapsedTime) * 10;
    pointLight2.position.x = Math.cos(elapsedTime) * 10;
    pointLight2.position.z = Math.sin(elapsedTime) * 10;
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Hide loading screen
setTimeout(() => {
    document.getElementById('loading').style.display = 'none';
}, 1000);

// Initialize
updateSlideCounter();
animate();
