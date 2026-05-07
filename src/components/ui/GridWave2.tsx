// components/GridWave.jsx
import { useEffect, useRef } from "react";
import { Scene, Color, PerspectiveCamera, WebGLRenderer, PlaneGeometry, ShaderMaterial, Points } from "three";

export default function GridWave({ themeColors }) {
  const containerRef = useRef(null);
  const materialRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !themeColors) return;

    const container = containerRef.current;

    // Parse hex colors to RGB for shader uniforms
    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255
      } : { r: 0.05, g: 0.07, b: 0.08 };
    };

    const bgColor = hexToRgb(themeColors.background);
    const accentColor = hexToRgb(themeColors.accent);
    const accent2Color = hexToRgb(themeColors.accent2);

    const uniforms = {
      u_time: { value: 0.0 },
      u_resolution: {
        value: {
          x: window.innerWidth * window.devicePixelRatio,
          y: window.innerHeight * window.devicePixelRatio
        }
      },
      u_pointsize: { value: 2.0 },
      u_noise_freq_1: { value: 3.0 },
      u_noise_amp_1: { value: 0.2 },
      u_spd_modifier_1: { value: 0.5 },
      u_noise_freq_2: { value: 2.0 },
      u_noise_amp_2: { value: 0.3 },
      u_spd_modifier_2: { value: 0.3 },
      u_opacity: { value: 0.0 },
      // Theme color uniforms
      u_bg_color: { value: bgColor },
      u_accent_color: { value: accentColor },
      u_primary_color: { value: accent2Color },
    };

    const scene = new Scene();
    scene.background = new Color(themeColors.background);
    sceneRef.current = scene;

    const camera = new PerspectiveCamera(6, window.innerWidth / window.innerHeight, 1, 100);
    camera.position.set(3, 10, 0.8);
    camera.lookAt(0, 0, 0);

    const renderer = new WebGLRenderer({ antialias: true });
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
        gl_PointSize = u_pointsize;
        vec3 pos = position;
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

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        
        // Create gradient based on position
        vec3 gradientStart = u_bg_color;
        vec3 gradientEnd = u_accent_color;
        vec3 gradientMid = u_primary_color;
        
        // Mix colors based on position
        vec3 color = mix(gradientStart, gradientMid, st.x);
        color = mix(color, gradientEnd, st.y);
        
        // Add some variation based on position for more interest
        color += vec3(st.x * 0.3, st.y * 0.2, (st.x + st.y) * 0.1);
        
        // Apply opacity for fade effect
        gl_FragColor = vec4(color, u_opacity);
      }
    `;

    const geometry = new PlaneGeometry(4, 4, 128, 128);
    const material = new ShaderMaterial({
      uniforms: uniforms,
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

    const startTime = Date.now();
    const fadeInDelay = 0.5;
    const fadeInDuration = 3.0;
    
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsed = (Date.now() - startTime) / 1000;
      uniforms.u_time.value = elapsed;
      
      if (elapsed < fadeInDelay) {
        uniforms.u_opacity.value = 0.0;
      } else if (elapsed < fadeInDelay + fadeInDuration) {
        uniforms.u_opacity.value = (elapsed - fadeInDelay) / fadeInDuration;
      } else {
        uniforms.u_opacity.value = 1.0;
      }
      
      renderer.render(scene, camera);
    };
    
    animate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [themeColors]); // Re-run effect when themeColors change

  return (
    <div className="fixed inset-0 -z-10">
      <div ref={containerRef} className="size-full"></div>
    </div>
  );
}