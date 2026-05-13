// components/GridWave.tsx
import { useEffect, useRef } from "react";
import { Scene, PerspectiveCamera, WebGLRenderer, PlaneGeometry, ShaderMaterial, Points } from "three";

// Define theme colors type
interface ThemeColors {
  background: string;
  accent: string;
  accent2?: string;
  primary?: string;
  pointSize?: number;
  contrast?: number;
}

// Define RGB color type
interface RGBColor {
  r: number;
  g: number;
  b: number;
}

// Define uniform values type
interface Uniforms {
  u_time: { value: number };
  u_resolution: { value: { x: number; y: number } };
  u_pointsize: { value: number };
  u_noise_freq_1: { value: number };
  u_noise_amp_1: { value: number };
  u_spd_modifier_1: { value: number };
  u_noise_freq_2: { value: number };
  u_noise_amp_2: { value: number };
  u_spd_modifier_2: { value: number };
  u_opacity: { value: number };
  u_bg_color: { value: RGBColor };
  u_accent_color: { value: RGBColor };
  u_primary_color: { value: RGBColor };
  u_contrast: { value: number };
}

// Define target colors type
interface TargetColors {
  background: RGBColor;
  accent: RGBColor;
  accent2: RGBColor;
  pointSize: number;
}

// Define current colors type
interface CurrentColors {
  background: RGBColor;
  accent: RGBColor;
  accent2: RGBColor;
  pointSize: number;
}

export default function GridWave({ themeColors }: { themeColors?: ThemeColors }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<ShaderMaterial | null>(null);
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<PerspectiveCamera | null>(null);
  const uniformsRef = useRef<Uniforms | null>(null);
  const animationRef = useRef<number | null>(null);
  const isInitializedRef = useRef<boolean>(false);
  
  // Store target colors for smooth transitions
  const targetColorsRef = useRef<TargetColors>({
    background: { r: 0.05, g: 0.07, b: 0.08 },
    accent: { r: 0.37, g: 0.83, b: 0.76 },
    accent2: { r: 0.12, g: 0.16, b: 0.22 },
    pointSize: 2.0
  });
  
  // Store current colors for interpolation
  const currentColorsRef = useRef<CurrentColors>({
    background: { r: 0.05, g: 0.07, b: 0.08 },
    accent: { r: 0.37, g: 0.83, b: 0.76 },
    accent2: { r: 0.12, g: 0.16, b: 0.22 },
    pointSize: 2.0
  });

  const hexToRgb = (hex: string): RGBColor => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16) / 255,
      g: parseInt(result[2], 16) / 255,
      b: parseInt(result[3], 16) / 255
    } : { r: 0.05, g: 0.07, b: 0.08 };
  };

  // Smooth transition function
  const animateColorTransition = (newColors: ThemeColors) => {
    if (!newColors) return;
    
    targetColorsRef.current = {
      background: hexToRgb(newColors.background),
      accent: hexToRgb(newColors.accent),
      accent2: hexToRgb(newColors.accent2 || newColors.primary || "#1E2A32"),
      pointSize: newColors.pointSize !== undefined ? newColors.pointSize : 2.0
    };
  };

  // Update colors with smooth interpolation
  const updateColors = () => {
    if (!uniformsRef.current) return;

    const lerp = (start: number, end: number, t: number): number => start + (end - start) * t;
    const transitionSpeed = 0.08;

    let needsUpdate = false;
    
    // Update color properties
    (['background', 'accent', 'accent2'] as const).forEach(colorType => {
      const current = currentColorsRef.current[colorType];
      const target = targetColorsRef.current[colorType];
      
      if (Math.abs(current.r - target.r) > 0.001 ||
          Math.abs(current.g - target.g) > 0.001 ||
          Math.abs(current.b - target.b) > 0.001) {
        needsUpdate = true;
        
        current.r = lerp(current.r, target.r, transitionSpeed);
        current.g = lerp(current.g, target.g, transitionSpeed);
        current.b = lerp(current.b, target.b, transitionSpeed);
      }
    });
    
    // Update point size with smooth transition
    const currentSize = currentColorsRef.current.pointSize;
    const targetSize = targetColorsRef.current.pointSize;
    if (Math.abs(currentSize - targetSize) > 0.01) {
      needsUpdate = true;
      currentColorsRef.current.pointSize = lerp(currentSize, targetSize, transitionSpeed);
    }

    if (needsUpdate) {
      // Update shader uniforms
      uniformsRef.current.u_bg_color.value = currentColorsRef.current.background;
      uniformsRef.current.u_accent_color.value = currentColorsRef.current.accent;
      uniformsRef.current.u_primary_color.value = currentColorsRef.current.accent2;
      uniformsRef.current.u_pointsize.value = currentColorsRef.current.pointSize;
      
      // DO NOT update scene background!
    }
  };

  // Trigger color transition when themeColors prop changes
  useEffect(() => {
    if (themeColors && isInitializedRef.current) {
      animateColorTransition(themeColors);
    }
  }, [themeColors]);

  // Initialize Three.js scene (only runs once)
  useEffect(() => {
    if (!containerRef.current || !themeColors) return;

    const container = containerRef.current;

    const bgColor = hexToRgb(themeColors.background);
    const accentColor = hexToRgb(themeColors.accent);
    const accent2Color = hexToRgb(themeColors.accent2 || themeColors.primary || "#1E2A32");
    const initialPointSize = themeColors.pointSize !== undefined ? themeColors.pointSize : 2.0;
    
    // Set initial current colors
    currentColorsRef.current = {
      background: bgColor,
      accent: accentColor,
      accent2: accent2Color,
      pointSize: initialPointSize
    };
    
    targetColorsRef.current = {
      background: bgColor,
      accent: accentColor,
      accent2: accent2Color,
      pointSize: initialPointSize
    };

    const uniforms: Uniforms = {
      u_time: { value: 0.0 },
      u_resolution: {
        value: {
          x: window.innerWidth * window.devicePixelRatio,
          y: window.innerHeight * window.devicePixelRatio
        }
      },
      u_pointsize: { value: initialPointSize },
      u_noise_freq_1: { value: 3.0 },
      u_noise_amp_1: { value: 0.2 },
      u_spd_modifier_1: { value: 0.5 },
      u_noise_freq_2: { value: 2.0 },
      u_noise_amp_2: { value: 0.3 },
      u_spd_modifier_2: { value: 0.3 },
      u_opacity: { value: 1.0 },
      u_bg_color: { value: bgColor },
      u_accent_color: { value: accentColor },
      u_primary_color: { value: accent2Color },
      u_contrast: { value: themeColors.contrast || 1.0 },
    };

    uniformsRef.current = uniforms;

    const scene = new Scene();
    scene.background = null;
    sceneRef.current = scene;

    const camera = new PerspectiveCamera(6, window.innerWidth / window.innerHeight, 1, 100);
    camera.position.set(3, 10, 0.8);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0); // Fully transparent
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const vertexShader = `
      #define PI 3.14159265359
      uniform float u_time;
      uniform float u_pointsize;
      uniform float u_noise_amp_1;
      uniform float u_noise_freq_1;
      uniform float u_spd_modifier_1;
      uniform float u_noise_amp_2;
      uniform float u_noise_freq_2;
      uniform float u_spd_modifier_2;

      float random (in vec2 st) {
          return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
      }

      float noise (in vec2 st) {
          vec2 i = floor(st);
          vec2 f = fract(st);
          float a = random(i);
          float b = random(i + vec2(1.0, 0.0));
          float c = random(i + vec2(0.0, 1.0));
          float d = random(i + vec2(1.0, 1.0));
          vec2 u = f*f*(3.0-2.0*f);
          return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
      }

      mat2 rotate2d(float angle){
          return mat2(cos(angle),-sin(angle), sin(angle),cos(angle));
      }

      void main() {
        // Add size variation based on position and noise
        vec3 pos = position;
        float sizeVariation = 0.7 + noise(pos.xy * 2.0 + u_time * 0.5) * 0.6;
        gl_PointSize = u_pointsize * sizeVariation;
        
        pos.z += noise(pos.xy * u_noise_freq_1 + u_time * u_spd_modifier_1) * u_noise_amp_1;
        pos.z += noise(rotate2d(PI / 4.) * pos.yx * u_noise_freq_2 - u_time * u_spd_modifier_2 * 0.6) * u_noise_amp_2;
        vec4 mvm = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvm;
      }
    `;

    const fragmentShader = `
      #ifdef GL_ES
      precision mediump float;
      #endif
      uniform vec2 u_resolution;
      uniform float u_opacity;
      uniform vec3 u_bg_color;
      uniform vec3 u_accent_color;
      uniform vec3 u_primary_color;
      uniform float u_contrast;

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        
        vec3 gradientStart = u_bg_color;
        vec3 gradientEnd = u_accent_color;
        vec3 gradientMid = u_primary_color;
        
        vec3 color = mix(gradientStart, gradientMid, st.x);
        color = mix(color, gradientEnd, st.y);
        
        // Add contrast boost
        color = pow(color, vec3(0.95)); // Gamma correction
        
        // Apply contrast adjustment
        color = (color - 0.5) * u_contrast + 0.5;
        
        gl_FragColor = vec4(color, u_opacity);
      }
    `;

    const geometry = new PlaneGeometry(4, 4, 128, 128);
    const material = new ShaderMaterial({
      uniforms: uniforms as any, // Type assertion for Three.js compatibility
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true,
    });
    
    materialRef.current = material;

    const mesh = new Points(geometry, material);
    mesh.rotation.x = Math.PI / 2;
    mesh.rotation.y = Math.PI / 4;
    mesh.position.set(0, -2, 0);
    scene.add(mesh);

    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      camera.position.x = 3 - scrollProgress * 2;
      camera.position.y = 10 - scrollProgress * 3;
      camera.position.z = 0.8 + scrollProgress * 1.2;
      camera.lookAt(0, 0, 0);
    };
    
    window.addEventListener("scroll", handleScroll);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.u_resolution.value.x = window.innerWidth * window.devicePixelRatio;
      uniforms.u_resolution.value.y = window.innerHeight * window.devicePixelRatio;
    };
    
    window.addEventListener("resize", handleResize);
    
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      const elapsed = (Date.now() - startTime) / 1000;
      uniforms.u_time.value = elapsed;
      
      // Update color interpolation on each frame
      updateColors();
      
      renderer.render(scene, camera);
    };
    
    const startTime = Date.now();
    animate();

    isInitializedRef.current = true;

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []); // Empty dependency array - only runs once

  return (
    <div className="fixed inset-0 -z-10">
      <div ref={containerRef} className="size-full"></div>
    </div>
  );
}