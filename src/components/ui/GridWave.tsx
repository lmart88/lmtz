import { useEffect, useRef } from "react";
import { Scene, Color, PerspectiveCamera, WebGLRenderer, PlaneGeometry, ShaderMaterial, Points } from "three";

export default function GridWave() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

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
      u_opacity: { value: 0.0 }, // Start at 0 for fade-in
    };

    const scene = new Scene();
    scene.background = new Color("#0d1214");

    const camera = new PerspectiveCamera(6, window.innerWidth / window.innerHeight, 1, 100);
    camera.position.set(3, 10, .8);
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

      void main() {
        vec2 st = gl_FragCoord.xy/u_resolution.xy;
        // gl_FragColor = vec4(vec3(0.0, st),1.0);

        // Red theme
        // vec3 color = vec3(0.9, 0.2, 0.3) * (st.x * 0.8 + 0.4);
        // gl_FragColor = vec4(color, 1.0);

        // Golden theme
        // vec3 color = vec3(1.0, 0.7, 0.2) * (0.5 + st.y * 0.8);
        // gl_FragColor = vec4(color, 1.0);

        // Color gradient based on position
        // vec3 colorA = vec3(0.1, 0.2, 0.8); // Blue
        // vec3 colorB = vec3(0.8, 0.2, 0.5); // Pink
        // vec3 colorC = vec3(0.2, 0.8, 0.4); // Green
        
        // Mix colors based on x and y positions
        // vec3 color = mix(colorA, colorB, st.x);
        // color = mix(color, colorC, st.y);
        // gl_FragColor = vec4(color, 1.0);

        // gl_FragColor = vec4(vec3(0.0, st),1.0); // Gradient Green
        gl_FragColor = vec4(vec3(st.x, 0.2, st.y),1.0);  // Purple gradient
        // gl_FragColor = vec4(vec3(st.x + 0.3, st.y + 0.2, 0.1),1.0);  // Orange gradient
        // gl_FragColor = vec4(vec3(0.1, st.x + 0.2, st.y + 0.5),1.0);  // Blue gradient
      }
    `;

    const geometry = new PlaneGeometry(4, 4, 128, 128);
    const material = new ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      transparent: true, // Enable transparency for fade effect
    });
    const mesh = new Points(geometry, material);
    mesh.rotation.x = Math.PI / 2;
    mesh.rotation.y = Math.PI / 4;
    mesh.position.set(0, -2, 0);
    scene.add(mesh);

    const handleScroll = () => {
      const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      
      // Animate camera position based on scroll
      // Starting position: (3, 8, -0.8)
      // Ending position: (0, 4, 2) - moves closer and centers
      camera.position.x = 3 - scrollProgress * 4;
      camera.position.y = 10 - scrollProgress * 3;
      camera.position.z = .8 + scrollProgress * 1.2;
      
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
    const fadeInDelay = 0.5; // 0.5 second delay before fade starts
    const fadeInDuration = 3.0; // 3 seconds fade-in duration
    
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsed = (Date.now() - startTime) / 1000;
      uniforms.u_time.value = elapsed;
      
      // Wait for delay, then fade in over duration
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
  }, []);

  return (
    <div className="bg-black fixed">
      <div ref={containerRef} className="fixed inset-0 size-full bg-black"></div>
      <div className="relative h-[300vh]"></div>
    </div>
  );
}