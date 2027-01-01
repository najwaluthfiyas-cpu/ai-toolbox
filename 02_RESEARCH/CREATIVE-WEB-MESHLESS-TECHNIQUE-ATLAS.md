# Creative Web — Meshless & Motion Technique Atlas
Neutral reference inventory, 2027-01-01. No prescribed visual concept, layout, animation sequence, brand, project, or ranking. No project-specific sources or assets are included. Use it as a research map, not as an installation script or list of mandatory techniques. All examples belong to their authors; inspect the particular License and asset rights before any commercial reuse. Links are public reference sources, not a claim that every referenced implementation is entirely mesh-free.

## Definitions and boundaries
Meshless visual rendering can describe implicit surfaces, pixel/texture fields, particles, direct analytic intersections or projected 2D geometry without an imported polygonal 3D model. A fullscreen raster triangle is not an authored object mesh. Some libraries named below support polygon meshes too; use their fullscreen/point/texture paths if a no-3D-mesh constraint applies. Distinguish analytic SDF, approximate visual shading, and physically validated simulation. A signed field blended between shapes need not remain an exact distance field. No specific effect is required.

## 1. Browser rendering substrates
| Technique / library | Scope | Public source |
|---|---|---|
| HTML/CSS layout, typography, compositing | semantic controls, native geometry, accessible content | [MDN CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) |
| Canvas 2D | vector/raster drawing, pixel operations, procedural textures, sprites | [MDN Canvas](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) |
| SVG paths / masks / filters | sharp glyph contour, vector effects, no 3D object model | [MDN SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) |
| WebGL 2 / GLSL | framebuffer, fragment shaders, GPU texture rendering | [MDN WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API) |
| WebGPU / WGSL | GPU compute, render pipelines, simulation, conditional support | [MDN WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) |
| OGL / regl | minimal WebGL wrappers, fullscreen shader support | [OGL](https://github.com/oframe/ogl), [regl](https://github.com/regl-project/regl) |
| PixiJS / p5.js | interactive 2D, sprite and procedural rendering | [PixiJS](https://github.com/pixijs/pixijs), [p5.js](https://github.com/processing/p5.js) |
| Three.js / TSL | fullscreen/analytic shader or points; also supports actual meshes | [Three.js](https://github.com/mrdoob/three.js), [TSL](https://threejs.org/docs/#api/en/renderers/webgpu/WebGPURenderer) |
| Paper Shaders | parameterized shader effects: gradients, procedural textures, metal, glass-like effects, patterns | [repository](https://github.com/paper-design/shaders) |

## 2. Shape, geometry and optical rendering
- **Analytic ray intersections** — plane, sphere, ellipsoid, box, cylinder, torus; fixed surfaces or procedural transforms, perspective or orthographic rays.
- **Signed distance fields (SDF)** — implicit primitive distance; union/intersection/difference; smooth minimum; shape blending, coordinate deformation, repetition, folding, domain warping; analytic or finite-difference normals.
- **Raymarching / sphere tracing** — adaptive ray steps, maximum distance/iterations, epsilon/edge treatment, level sets/metaball fields. [Liquid raymarching](https://tympanus.net/codrops/2024/07/15/how-to-create-a-liquid-raymarching-scene-using-three-js-shading-language/), [interactive metaballs](https://tympanus.net/codrops/2025/06/09/how-to-create-interactive-droplet-like-metaballs-with-three-js-and-glsl/).
- **Procedural lighting** — ambient and direct lights, normal-based diffuse/specular, Schlick Fresnel, physically inspired roughness, soft contact shadow approximations, ambient occlusion, environment-map lookup, tone mapping, color space.
- **Optical effects** — refraction/reflection using analytical ray or screen-space sampling, fake glass vs real transmission, thin-film interference, chromatic separation, displacement maps, light scattering; [lens refraction](https://tympanus.net/codrops/2023/10/10/progressively-enhanced-webgl-lens-refraction/), [wavy shader/refraction](https://tympanus.net/codrops/2025/10/25/dissecting-a-wavy-shader-sine-refraction-and-serendipity/). Examples may combine other techniques.
- **Volumetric rendering** — ray integration, density/noise, volume fog, volumetric shadows, clouds, procedural volume and smooth falloff; cost scales with ray steps.
- **Camera math & 2.5D** — projection, depth sorting, parallax, CSS perspective, transforms, layered sprites, perspective-correct sampling, displacement maps, depth maps, screen-space composition. [MDN CSS transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transforms).

## 3. Procedural materials, patterns and 2D fields
- **Value/gradient/Simplex/Worley noise**, fBm, turbulence, domain warping, curl noise, tiled/permutation noise.
- **Patterns and generative logic** — Voronoi/Delaunay, cellular automata, L-systems, recursive subdivision, reaction-diffusion, vector fields, distance-to-curve, halftone/dithering, chromatic gradients, woven textures, grain, stippling, line art, procedural normal and roughness maps. [Paper Shaders](https://github.com/paper-design/shaders), [d3-delaunay](https://github.com/d3/d3-delaunay), [Field Play](https://anvaka.github.io/fieldplay/).
- **Raster/image effects** — displacement, UV distortion, pixel sorting, blur convolution/bloom, depth maps, flow maps, masking, dithering, progressive reveal, channel separation and texture sampling. [Fluid distortion](https://tympanus.net/codrops/2022/04/11/creating-a-fluid-distortion-animation-with-three-js/).
- **Composition and assets** — original still render/texture, vector and bitmap hybrids, sprite atlases, transparent PNG/AVIF/WebP where applicable, separate visible semantic DOM, explicit license provenance. [WebGL texture tutorial](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/Tutorial/Using_textures_in_WebGL).

## 4. Dynamic systems and geometric transformations
- Particle systems with per-particle state, flow fields, kinematic springs, attraction/repulsion, boids, collision, verlet/PBD integration, GPU feedback texture/simulation MRT or compute shaders; sprites or estimated metaball surfaces can avoid mesh reconstruction.
- Fluid advection and pressure projection, flow maps, ink diffusion, ping-pong render targets, screen-space fluid thickness and norms, density field, particle-based methods. [WebGPU fluid simulations](https://tympanus.net/codrops/2025/02/26/webgpu-fluid-simulations-high-performance-real-time-rendering/); [fluid X-ray reveal](https://tympanus.net/codrops/2026/03/23/building-a-dual-scene-fluid-x-ray-reveal-effect-in-three-js/). Some examples use meshes; distinguish screen-space alternatives.
- Folded surfaces, rigid hinges, curve folding, displacement approximations, analytic panel intersection, CSS 3D, direct projected 2D. [Tachi rigid-folding paper](https://origami.c.u-tokyo.ac.jp/~tachi/cg/SimulationOfRigidOrigami_tachi_4OSME.pdf), [Origami Simulator](https://origamisimulator.org/), [FOLD format](https://github.com/edemaine/fold). Simulator uses polygonal geometry; it is mathematical reference, not automatically meshless.
- Typography and contours: SVG Bezier paths, glyph outline masks, clipping/reveal, SDF/MSDF text, glyph winding rules, contour interpolation, signed-distance blends, Canvas2D text, variable fonts, path-following text; [msdfgen](https://github.com/Chlumsky/msdfgen), [SVG](https://developer.mozilla.org/en-US/docs/Web/SVG).
- Kinetic typography, independent character/word transforms, trail render-target accumulation, velocity-stretch, typographic masks. [Scroll-driven ghost trails](https://tympanus.net/codrops/2026/10/13/scroll-driven-ghost-trails/).

## 5. Motion, orchestration and spatial transitions
| Technique | Scope | Source |
|---|---|---|
| CSS transitions/keyframes | state-driven transforms, eased opacity, compositor animations | [MDN transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Transitions) |
| Web Animations API | timeline-controlled play/pause/reversal, interruptible animations | [MDN WAAPI](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) |
| Native scroll-linked motion | scroll()/view() timelines, sticky sections, native scrolling | [MDN scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) |
| View Transition API / FLIP | shared element layout changes, measured before/after positions, route transitions | [MDN View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), [FLIP principle](https://aerotwist.com/blog/flip-your-animations/) |
| GSAP / ScrollTrigger / Flip | temporal sequencing and scroll progress | [GSAP](https://gsap.com/docs/v3/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [Flip](https://gsap.com/docs/v3/Plugins/Flip/) |
| Motion / spring dynamics | gesture-driven, layout motion; springs/damping | [Motion](https://motion.dev/docs) |
| Lenis | optional smooth scroll integration with native semantics | [Lenis](https://github.com/darkroomengineering/lenis) |
| CSS clip-path, masks, SVG filters | shape transitions, split reveal, vector effects | [MDN clip-path](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path), [MDN masking](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_masking) |
| State machines | discrete states, input/cancellation, deterministic logic | [XState](https://github.com/statelyai/xstate) |

## 6. Interactive content and evidence
Semantic HTML, native form/input, pointer/keyboard/touch equivalence, visible focus, reversible navigation, WebGL or Canvas as progressive enhancement, reduced motion, pausing offscreen animation, lazy content, error states. Runtime asset and motion tests: [Playwright](https://playwright.dev/), [axe-core](https://github.com/dequelabs/axe-core), [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [web.dev Core Web Vitals](https://web.dev/articles/vitals).
Performance: measure byte weight, shader compile/texture uploads, frame time/p95/long tasks, mobile physical devices. Texture atlas, compression, deferred decode/upload, adaptive render resolution, single critical GPU context, teardown/disposal, no unnecessary network or paid runtime. A numerical target or software browser test is not physical-device proof.

## 7. Further public research maps (not prescribed designs)
- [Index.opensource, 490-entry public catalogue](https://indexopensource.com/index) — creative software/reference inventory, verify each upstream license and exact repo separately.
- [Codrops creative coding and published case studies](https://tympanus.net/codrops/) — author explanations and technical demonstrations; examples may include 3D meshes/assets and protected design rights, not a mandatory style.
- [GitHub creative-coding topic](https://github.com/topics/creative-coding) — discovery only; licenses vary.
- [WebGL Fundamentals](https://webglfundamentals.org/) — rendering math and practical WebGL examples.
- [The Book of Shaders](https://thebookofshaders.com/) — fragment shader and procedural field foundations.

This is a broad, non-exhaustive technical taxonomy. No library is automatically approved, installed, or endorsed. Project-specific decisions, visual references, brand assets, prompts and private files intentionally excluded.
