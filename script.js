// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.skill-category, .project-card, .timeline-item, .certificate-card, .achievement-item, .stat-item, .contact-item'
    );
    
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
});

// Counter Animation for Stats
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '') + 
                                 (element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
};

// Observe stats for counter animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statNumber = entry.target.querySelector('.stat-number');
            const text = statNumber.textContent;
            const number = parseFloat(text.replace(/[^0-9.]/g, ''));
            statNumber.textContent = '0' + (text.includes('+') ? '+' : '') + 
                                   (text.includes('%') ? '%' : '');
            animateCounter(statNumber, number);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    statsObserver.observe(item);
});

// Typing Effect for Hero Title (Optional Enhancement)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    const typeWriter = () => {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    };
    
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Active Navigation Link Highlighting
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Skill Tags Hover Effect
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Project Cards Tilt Effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Smooth Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Scroll Progress Indicator
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

// Enhanced Scroll to Top Button
const createScrollToTop = () => {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Scroll to top');
    button.setAttribute('title', 'Scroll to top');
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    const toggleButton = () => {
        if (window.pageYOffset > 300) {
            button.classList.add('show');
        } else {
            button.classList.remove('show');
        }
    };
    
    window.addEventListener('scroll', toggleButton);
    
    // Smooth scroll to top
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Keyboard accessibility
    button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
};

// Initialize scroll features
createScrollProgress();
createScrollToTop();

// Add CSS for active nav link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Form Validation (if contact form is added later)
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Helper function to create colorful text texture from Java code
const createJavaCodeTexture = (code, width = 2560, height = 500, bgColor) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    
    // Colorful gradient background
    const gradient = context.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, bgColor.start);
    gradient.addColorStop(1, bgColor.end);
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
    
    // Add subtle pattern overlay
    context.fillStyle = 'rgba(255, 255, 255, 0.03)';
    for (let i = 0; i < width; i += 20) {
        context.fillRect(i, 0, 1, height);
    }
    
    // Text styling - large, bold font for full width display
    context.font = 'bold 32px "Courier New", monospace';
    context.textBaseline = 'top';
    context.textAlign = 'left';
    
    // Split code into lines and draw
    const lines = code.split('\n');
    const lineHeight = 42;
    const padding = 40;
    
    lines.forEach((line, index) => {
        // Professional syntax highlighting with vibrant colors
        if (line.includes('public') || line.includes('private') || line.includes('protected')) {
            context.fillStyle = '#ff6b9d'; // Pink for access modifiers
        } else if (line.includes('class') || line.includes('interface') || line.includes('extends')) {
            context.fillStyle = '#ffd93d'; // Yellow for class keywords
        } else if (line.includes('void') || line.includes('int') || line.includes('String') || line.includes('boolean')) {
            context.fillStyle = '#6bcf7f'; // Green for types
        } else if (line.includes('return') || line.includes('if') || line.includes('else') || line.includes('for') || line.includes('while')) {
            context.fillStyle = '#4ecdc4'; // Cyan for control flow
        } else if (line.includes('System.out') || line.includes('println') || line.includes('print')) {
            context.fillStyle = '#95e1d3'; // Light cyan for output
        } else if (line.trim().startsWith('//')) {
            context.fillStyle = '#a8dadc'; // Light blue for comments
        } else if (line.includes('{') || line.includes('}')) {
            context.fillStyle = '#f38181'; // Coral for braces
        } else {
            context.fillStyle = '#ffffff'; // White for regular code
        }
        
        // Draw text with glow effect
        context.shadowColor = context.fillStyle;
        context.shadowBlur = 8;
        context.shadowOffsetX = 0;
        context.shadowOffsetY = 0;
        
        // Draw text
        context.fillText(line, padding, padding + (index * lineHeight));
        
        // Reset shadow
        context.shadowBlur = 0;
    });
    
    // Add border
    context.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    context.lineWidth = 3;
    context.strokeRect(0, 0, width, height);
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
};

// Three.js 3D Background Animation with Java Programs
const initThreeJS = () => {
    const canvas = document.getElementById('threejs-canvas');
    if (!canvas) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Professional Java program examples with colorful backgrounds
    const javaPrograms = [
        {
            code: `public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
        System.out.println("Welcome to Java!");
    }
}`,
            title: 'Hello World',
            bgColor: { start: 'rgba(99, 102, 241, 0.9)', end: 'rgba(139, 92, 246, 0.9)' }
        },
        {
            code: `public class Calculator {
    public static int add(int a, int b) {
        return a + b;
    }
    public static int multiply(int a, int b) {
        return a * b;
    }
}`,
            title: 'Calculator',
            bgColor: { start: 'rgba(236, 72, 153, 0.9)', end: 'rgba(219, 39, 119, 0.9)' }
        },
        {
            code: `public class Factorial {
    public static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }
}`,
            title: 'Factorial',
            bgColor: { start: 'rgba(34, 197, 94, 0.9)', end: 'rgba(22, 163, 74, 0.9)' }
        },
        {
            code: `public class ArrayOperations {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int sum = 0;
        for (int num : arr) {
            sum += num;
        }
        System.out.println("Sum: " + sum);
    }
}`,
            title: 'Array Sum',
            bgColor: { start: 'rgba(251, 146, 60, 0.9)', end: 'rgba(249, 115, 22, 0.9)' }
        },
        {
            code: `public class StringUtils {
    public static String reverse(String str) {
        return new StringBuilder(str)
            .reverse().toString();
    }
}`,
            title: 'Reverse String',
            bgColor: { start: 'rgba(14, 165, 233, 0.9)', end: 'rgba(2, 132, 199, 0.9)' }
        },
        {
            code: `public class MathOperations {
    public static int power(int base, int exp) {
        if (exp == 0) return 1;
        return base * power(base, exp - 1);
    }
}`,
            title: 'Power',
            bgColor: { start: 'rgba(168, 85, 247, 0.9)', end: 'rgba(147, 51, 234, 0.9)' }
        },
        {
            code: `public class Validator {
    public static boolean isPalindrome(String s) {
        String reversed = new StringBuilder(s)
            .reverse().toString();
        return s.equals(reversed);
    }
}`,
            title: 'Palindrome',
            bgColor: { start: 'rgba(244, 63, 94, 0.9)', end: 'rgba(225, 29, 72, 0.9)' }
        },
        {
            code: `public class Fibonacci {
    public static int fib(int n) {
        if (n <= 1) return n;
        return fib(n-1) + fib(n-2);
    }
}`,
            title: 'Fibonacci',
            bgColor: { start: 'rgba(20, 184, 166, 0.9)', end: 'rgba(13, 148, 136, 0.9)' }
        },
        {
            code: `public class Sorter {
    public static void bubbleSort(int[] arr) {
        for (int i = 0; i < arr.length; i++) {
            for (int j = 0; j < arr.length-1; j++) {
                if (arr[j] > arr[j+1]) {
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                }
            }
        }
    }
}`,
            title: 'Bubble Sort',
            bgColor: { start: 'rgba(234, 179, 8, 0.9)', end: 'rgba(202, 138, 4, 0.9)' }
        },
        {
            code: `public class PrimeChecker {
    public static boolean isPrime(int n) {
        if (n <= 1) return false;
        for (int i = 2; i <= Math.sqrt(n); i++) {
            if (n % i == 0) return false;
        }
        return true;
    }
}`,
            title: 'Prime Checker',
            bgColor: { start: 'rgba(59, 130, 246, 0.9)', end: 'rgba(37, 99, 235, 0.9)' }
        }
    ];

    // Create colorful floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        posArray[i] = (Math.random() - 0.5) * 25;
        posArray[i + 1] = (Math.random() - 0.5) * 25;
        posArray[i + 2] = (Math.random() - 0.5) * 15;
        
        // Random vibrant colors
        colorArray[i] = Math.random();
        colorArray[i + 1] = Math.random();
        colorArray[i + 2] = Math.random();
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Calculate plane dimensions to cover 100% width of browser
    // With FOV 75 and camera at z=6, visible width ≈ 2 * z * tan(FOV/2)
    const cameraDistance = 6;
    const fovRad = (75 * Math.PI) / 180;
    const visibleWidth = 2 * cameraDistance * Math.tan(fovRad / 2);
    const planeWidth = visibleWidth * 1.2; // 100% width coverage
    const planeHeight = 3.0; // Larger height for bigger code blocks
    
    // Create 3D planes with colorful Java code - vertical scrolling with 100% width
    const codePlanes = [];
    const scrollSpeed = 0.012; // Smooth vertical scroll speed
    const planeSpacing = 3.2; // Vertical spacing between planes
    const startY = 12; // Starting Y position (top of screen)
    const numDuplicates = 4; // Number of times to duplicate programs for seamless loop
    
    // Create multiple sets of programs for continuous vertical scrolling
    const allPrograms = [];
    for (let i = 0; i < numDuplicates; i++) {
        javaPrograms.forEach(program => allPrograms.push(program));
    }
    
    allPrograms.forEach((program, index) => {
        const texture = createJavaCodeTexture(program.code, 2560, 500, program.bgColor);
        texture.needsUpdate = true;
        
        const planeGeometry = new THREE.PlaneGeometry(planeWidth, planeHeight);
        const planeMaterial = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide
        });
        
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        
        // Position planes vertically stacked, centered horizontally (x=0 for 100% width)
        const initialY = startY - (index * planeSpacing);
        plane.position.set(
            0, // Centered horizontally - covers full width
            initialY, // Stacked vertically from top
            -4 // Behind particles
        );
        
        // Make planes face camera (flat, no rotation)
        plane.rotation.x = 0;
        plane.rotation.y = 0;
        plane.rotation.z = 0;
        
        scene.add(plane);
        codePlanes.push({ 
            mesh: plane, 
            initialY: initialY,
            currentY: initialY
        });
    });

    // Add colorful geometric shapes
    const shapes = [];
    const colors = [0xff6b9d, 0xffd93d, 0x6bcf7f, 0x4ecdc4, 0x95e1d3, 0xf38181];
    const geometries = [
        new THREE.IcosahedronGeometry(0.3, 0),
        new THREE.OctahedronGeometry(0.3, 0),
        new THREE.TetrahedronGeometry(0.35, 0)
    ];
    
    for (let i = 0; i < 8; i++) {
        const geometry = geometries[Math.floor(Math.random() * geometries.length)];
        const material = new THREE.MeshBasicMaterial({
            color: colors[Math.floor(Math.random() * colors.length)],
            transparent: true,
            opacity: 0.4,
            wireframe: true
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 15,
            (Math.random() - 0.5) * 10
        );
        mesh.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        scene.add(mesh);
        shapes.push(mesh);
    }

    camera.position.z = cameraDistance;
    camera.position.y = 0;
    camera.position.x = 0;

    // Animation loop
    let time = 0;
    const bottomBoundary = -12; // When plane reaches this Y, reset to top
    
    const animate = () => {
        requestAnimationFrame(animate);
        time += 0.01;

        // Rotate particles with dynamic motion
        particlesMesh.rotation.y = time * 0.15;
        particlesMesh.rotation.x = Math.sin(time * 0.5) * 0.1;

        // Animate code planes - continuous vertical scrolling
        codePlanes.forEach((item, index) => {
            // Move plane downward continuously
            item.currentY -= scrollSpeed;
            item.mesh.position.y = item.currentY;
            
            // Keep planes flat and facing camera
            item.mesh.rotation.x = 0;
            item.mesh.rotation.y = 0;
            item.mesh.rotation.z = 0;
            
            // Reset to top when plane goes below view for seamless loop
            if (item.currentY < bottomBoundary) {
                // Find the highest plane to position this one above it
                const highestY = Math.max(...codePlanes.map(p => p.currentY));
                item.currentY = highestY + planeSpacing;
                item.initialY = item.currentY;
            }
        });

        // Animate shapes with varied motion
        shapes.forEach((shape, index) => {
            shape.rotation.x += 0.01 + (index * 0.002);
            shape.rotation.y += 0.01 + (index * 0.002);
            shape.position.y += Math.sin(time + index) * 0.01;
            shape.position.x += Math.cos(time * 0.5 + index) * 0.005;
        });

        renderer.render(scene, camera);
    };

    // Handle window resize - recalculate plane width for 100% coverage
    const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        
        // Recalculate visible width and plane width to maintain 100% coverage
        const newVisibleWidth = 2 * cameraDistance * Math.tan(fovRad / 2);
        const newPlaneWidth = newVisibleWidth * 1.2; // 100% width coverage
        
        // Update all plane geometries to maintain full width
        codePlanes.forEach((item, index) => {
            item.mesh.geometry.dispose();
            item.mesh.geometry = new THREE.PlaneGeometry(newPlaneWidth, planeHeight);
            // Keep planes centered horizontally (x=0) for full width coverage
            item.mesh.position.x = 0;
            
            // Recreate texture with proper background color
            const programIndex = index % javaPrograms.length;
            const program = javaPrograms[programIndex];
            const newTexture = createJavaCodeTexture(program.code, 2560, 500, program.bgColor);
            item.mesh.material.map = newTexture;
            item.mesh.material.needsUpdate = true;
        });
    };

    window.addEventListener('resize', handleResize);
    animate();
};

// Initialize Three.js when DOM is loaded
if (typeof THREE !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initThreeJS, 500);
    });
}

// Console Message
console.log('%c👋 Welcome to Basappa\'s Portfolio!', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, JavaScript, and Three.js', 'color: #6b7280; font-size: 14px;');

