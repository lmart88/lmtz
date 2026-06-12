// components/GridWave.tsx
import { useEffect, useRef } from "react";
import { Scene, PerspectiveCamera, WebGLRenderer, PlaneGeometry, ShaderMaterial, Points } from "three";

// Define theme colors type
interface ThemeColors {
  background?: string;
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
  u_audio_intensity: { value: number };
}

// Define target colors type
interface TargetColors {
  background: RGBColor;
  accent: RGBColor;
  accent2: RGBColor;
  contrast: number;
  pointSize: number;
}

// Define current colors type
interface CurrentColors {
  background: RGBColor;
  accent: RGBColor;
  accent2: RGBColor;
  contrast: number;
  pointSize: number;
}

export default function GridWave({ themeColors, isPlaying }: { 
  themeColors?: ThemeColors;
  isPlaying: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const materialRef = useRef<ShaderMaterial | null>(null);
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<PerspectiveCamera | null>(null);
  const uniformsRef = useRef<Uniforms | null>(null);
  const animationRef = useRef<number | null>(null);
  const isInitializedRef = useRef<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const audioSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioRafRef = useRef<number | null>(null);
  const audioDataRef = useRef<{ intensity: number }>({ intensity: 0 });
  
  // Store target colors for smooth transitions
  const targetColorsRef = useRef<TargetColors>({
    background: { r: 0.05, g: 0.07, b: 0.08 },
    accent: { r: 0.37, g: 0.83, b: 0.76 },
    accent2: { r: 0.12, g: 0.16, b: 0.22 },
    contrast: 1.0,
    pointSize: 2.0
  });
  
  // Store current colors for interpolation
  const currentColorsRef = useRef<CurrentColors>({
    background: { r: 0.05, g: 0.07, b: 0.08 },
    accent: { r: 0.37, g: 0.83, b: 0.76 },
    accent2: { r: 0.12, g: 0.16, b: 0.22 },
    contrast: 1.0,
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
      background: hexToRgb(newColors.background || '#050708'),
      accent: hexToRgb(newColors.accent),
      accent2: hexToRgb(newColors.accent2 || newColors.primary || "#1E2A32"),
      contrast: newColors.contrast !== undefined ? newColors.contrast : 1.0,
      pointSize: newColors.pointSize !== undefined ? newColors.pointSize : 2.0
    };
  };

  const ensureAudioAnalyser = () => {
    if (!audioRef.current || !audioContextRef.current) return;
    if (audioRafRef.current !== null) return;

    if (!analyserRef.current) {
      const analyser = audioContextRef.current.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.85;
      analyser.minDecibels = -90;
      analyser.maxDecibels = -10;

      if (!audioSourceRef.current) {
        try {
          audioSourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current as HTMLMediaElement);
        } catch (err) {
          console.warn('Could not create MediaElementSource for analyser:', err);
        }
      }

      try { audioSourceRef.current?.connect(analyser); } catch {}
      try { analyser.connect(audioContextRef.current.destination); } catch {}

      analyserRef.current = analyser;
    }

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);

    const updateAudio = () => {
      if (isPlayingRef.current && audioRef.current && !audioRef.current.paused && analyserRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        let peak = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const normalized = dataArray[i] / 255;
          sum += normalized;
          peak = Math.max(peak, normalized);
        }
        const average = sum / dataArray.length;
        const intensity = Math.max(average * 1.4, peak * 0.85);
        audioDataRef.current.intensity = Math.min(1, Math.pow(intensity, 1.5) * 1.4);
      } else {
        audioDataRef.current.intensity = Math.max(0, audioDataRef.current.intensity * 0.92);
      }
      audioRafRef.current = requestAnimationFrame(updateAudio);
    };

    updateAudio();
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
    
    // Update contrast with smooth transition
    const currentContrast = currentColorsRef.current.contrast;
    const targetContrast = targetColorsRef.current.contrast;
    if (Math.abs(currentContrast - targetContrast) > 0.001) {
      needsUpdate = true;
      currentColorsRef.current.contrast = lerp(currentContrast, targetContrast, transitionSpeed);
    }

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
      uniformsRef.current.u_contrast.value = currentColorsRef.current.contrast;
      uniformsRef.current.u_pointsize.value = currentColorsRef.current.pointSize;
    }
  };

  // Trigger color transition when themeColors prop changes
  useEffect(() => {
    if (themeColors && isInitializedRef.current) {
      animateColorTransition(themeColors);
    }
  }, [themeColors]);

  // Initialize audio on component mount
  useEffect(() => {
    // Create audio element with default music file from public folder
    audioRef.current = new Audio("../../../Boris_Brejcha_Minimal_Techno.mp3");
    // audioRef.current = new Audio("../Boris_Brejcha_Minimal_Techno.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.7;

    audioRef.current.addEventListener('error', (e) => {
      console.error('Audio failed to load:', e);
      console.log('Make sure the file exists at: /Boris_Brejcha_Minimal_Techno.mp3');
    });

    audioRef.current.addEventListener('canplaythrough', () => {
      console.log('Audio loaded successfully!');
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Keep play state ref current
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Listen for user-gesture toggle events so we can call play() synchronously
  useEffect(() => {
    const onToggle = async (e: Event) => {
      const detail = (e as CustomEvent)?.detail as { playing: boolean } | undefined;
      if (!detail) return;
      const playing = !!detail.playing;

      isPlayingRef.current = playing;

      // Ensure audio element exists
      if (!audioRef.current) return;

      // Create audio context and analyser synchronously in user gesture when possible
      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }

        // try resume first
        if (audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
        }

        // create source if missing
        try {
          if (!audioSourceRef.current) {
            audioSourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current as HTMLMediaElement);
          }
        } catch (err) {
          // ignore: source might already be created elsewhere
        }

        // create analyser if missing and connect
        if (!analyserRef.current && audioContextRef.current) {
          const analyser = audioContextRef.current.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.85;
          analyser.minDecibels = -90;
          analyser.maxDecibels = -10;
          analyserRef.current = analyser;
          try { audioSourceRef.current?.connect(analyserRef.current); } catch {}
          try { analyserRef.current.connect(audioContextRef.current.destination); } catch {}
        }

        ensureAudioAnalyser();

        if (playing) {
          // Directly call play() in the user gesture handler to satisfy policies
          await audioRef.current.play();
        } else {
          audioRef.current.pause();
        }
      } catch (err) {
        console.warn('Playback failed in toggle handler:', err);
      }
    };

    window.addEventListener('lmtz-toggle-play', onToggle as EventListener);
    return () => window.removeEventListener('lmtz-toggle-play', onToggle as EventListener);
  }, []);

  // Initialize Three.js scene (only runs once)
  useEffect(() => {
    if (!containerRef.current) return;

    const initialThemeColors: ThemeColors = themeColors || {
      background: '#050708',
      accent: '#21F4FF',
      accent2: '#0DC09A',
      contrast: 1.0,
      pointSize: 2.0
    };

    const container = containerRef.current;

    const bgColor = hexToRgb(initialThemeColors.background || '#050708');
    const accentColor = hexToRgb(initialThemeColors.accent);
    const accent2Color = hexToRgb(initialThemeColors.accent2 || initialThemeColors.primary || "#1E2A32");
    const initialPointSize = initialThemeColors.pointSize !== undefined ? initialThemeColors.pointSize : 2.0;
    const initialContrast = initialThemeColors.contrast !== undefined ? initialThemeColors.contrast : 1.0;
    
    // Set initial current colors
    currentColorsRef.current = {
      background: bgColor,
      accent: accentColor,
      accent2: accent2Color,
      contrast: initialContrast,
      pointSize: initialPointSize
    };
    
    targetColorsRef.current = {
      background: bgColor,
      accent: accentColor,
      accent2: accent2Color,
      contrast: initialContrast,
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
      u_contrast: { value: initialContrast },
      u_audio_intensity: { value: 0.0 },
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
  uniform float u_audio_intensity;

  varying float vAudioIntensity;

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
    vAudioIntensity = u_audio_intensity;
    vec3 pos = position;
    
    // Audio-reactive size variation
    float audioScale = 0.8 + u_audio_intensity * 0.8;
    float sizeVariation = 0.7 + noise(pos.xy * 2.0 + u_time * 0.5) * 0.6;
    gl_PointSize = u_pointsize * sizeVariation * audioScale;
    
    // Base wave with audio modulation
    float audioMod = 1.0 + u_audio_intensity * 1.5;
    
    pos.z += noise(pos.xy * u_noise_freq_1 + u_time * u_spd_modifier_1) * 
             u_noise_amp_1 * audioMod;
    
    pos.z += noise(rotate2d(PI / 4.) * pos.yx * u_noise_freq_2 - u_time * u_spd_modifier_2 * 0.6) * 
             u_noise_amp_2 * audioMod;
    
    vec4 mvm = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvm;
  }
`;

const fragmentShader = `
  #ifdef GL_ES
  precision highp float;
  #endif
  uniform vec2 u_resolution;
  uniform float u_opacity;
  uniform vec3 u_bg_color;
  uniform vec3 u_accent_color;
  uniform vec3 u_primary_color;
  uniform float u_contrast;
  uniform float u_audio_intensity;
  
  varying float vAudioIntensity;

  void main() {
    vec2 st = gl_FragCoord.xy / u_resolution.xy;
    
    float audioIntensity = u_audio_intensity;
    float intensityBoost = 0.5 + audioIntensity * 0.8;
    
    vec3 gradientStart = u_bg_color * (0.8 + audioIntensity * 0.4);
    vec3 gradientEnd = u_accent_color * intensityBoost;
    vec3 gradientMid = u_primary_color * (0.9 + audioIntensity * 0.3);
    
    vec3 color = mix(gradientStart, gradientMid, st.x);
    color = mix(color, gradientEnd, st.y);
    
    color = pow(color, vec3(0.95));
    color = (color - 0.5) * u_contrast + 0.5;
    
    float alpha = u_opacity * (0.8 + audioIntensity * 0.3);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

    const geometry = new PlaneGeometry(4, 4, 256, 256);
    const material = new ShaderMaterial({
      uniforms: uniforms as any,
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

    const handleResize = () => {
      if (!cameraRef.current || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.u_resolution.value.x = window.innerWidth * window.devicePixelRatio;
      uniforms.u_resolution.value.y = window.innerHeight * window.devicePixelRatio;
    };
    
    window.addEventListener("resize", handleResize);
    
    // Setup audio analyzer (will write to shared ref)
    
    ensureAudioAnalyser();
    
    let startTime = Date.now();
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      const elapsed = (Date.now() - startTime) / 1000;
      uniforms.u_time.value = elapsed;
      uniforms.u_audio_intensity.value = audioDataRef.current.intensity;
      
      // Update color interpolation on each frame
      updateColors();
      
      renderer.render(scene, camera);
    };
    
    animate();
    isInitializedRef.current = true;

    return () => {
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
  }, []); // Initialize once and let theme updates interpolate smoothly

  // Handle play/pause changes
  useEffect(() => {
    const handlePlayPause = async () => {
      isPlayingRef.current = isPlaying;

      if (!audioRef.current) return;

      // If an AudioContext already exists, try to resume it and play; otherwise rely on the
      // user-gesture 'lmtz-toggle-play' flow to create the context and call play().
      try {
        if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
        }
        if (isPlaying) {
          await audioRef.current.play().catch((err) => {
            console.warn('play() rejected in non-user-gesture effect:', err);
          });
        } else {
          audioRef.current.pause();
        }
      } catch (err) {
        console.warn('Error handling play/pause effect:', err);
      }
    };

    handlePlayPause();
  }, [isPlaying]);

  return (
    <div className="fixed inset-0 -z-10">
      <div ref={containerRef} className="size-full"></div>
    </div>
  );
}