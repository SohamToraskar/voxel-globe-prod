import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  VoxelModelResult,
  areMonumentModelsLoaded,
  buildVoxelMonument,
  ensureMonumentModels,
} from './voxelModels';

export interface PreviewOptions {
  interactive?: boolean;
  autoRotate?: boolean;
  showGridFloor?: boolean;
}

export class MonumentPreviewEngine {
  private container: HTMLElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private controls: OrbitControls;

  private modelWrapper = new THREE.Group();
  private currentModel: VoxelModelResult | null = null;
  private keyLight: THREE.DirectionalLight;
  private ambientLight: THREE.AmbientLight;
  private rimLight: THREE.PointLight;
  private pedestal: THREE.Mesh;

  private explodeAmount = 0;
  private explodeTarget = 0;
  private isNight = false;
  private isWireframe = false;

  private rafId = 0;
  private clock = new THREE.Clock();
  private disposed = false;
  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, options: PreviewOptions = {}) {
    this.container = container;
    this.scene = new THREE.Scene();

    const width = container.clientWidth || 300;
    const height = container.clientHeight || 220;

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(3.4, 2.5, 3.8);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.enableZoom = options.interactive ?? true;
    this.controls.minDistance = 2.0;
    this.controls.maxDistance = 8.5;
    this.controls.autoRotate = options.autoRotate ?? true;
    this.controls.autoRotateSpeed = 2.4;
    this.controls.target.set(0, 0.9, 0);

    // Studio lighting
    this.ambientLight = new THREE.AmbientLight(0xdbeafe, 0.85);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xfffbeb, 1.8);
    this.keyLight.position.set(5, 8, 5);
    this.scene.add(this.keyLight);

    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    fillLight.position.set(-5, 3, -4);
    this.scene.add(fillLight);

    this.rimLight = new THREE.PointLight(0xf59e0b, 0.9, 14);
    this.rimLight.position.set(0, 3.2, -3.5);
    this.scene.add(this.rimLight);

    // Sleek dark holographic turntable pedestal
    const pedGeo = new THREE.CylinderGeometry(1.38, 1.5, 0.14, 32);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.4,
      metalness: 0.6,
    });
    this.pedestal = new THREE.Mesh(pedGeo, pedMat);
    this.pedestal.position.y = -0.07;
    this.scene.add(this.pedestal);

    const ringGeo = new THREE.RingGeometry(1.42, 1.5, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    this.scene.add(ring);

    if (options.showGridFloor) {
      const grid = new THREE.GridHelper(10, 20, 0x38bdf8, 0x1e293b);
      grid.position.y = -0.14;
      (grid.material as THREE.Material).transparent = true;
      (grid.material as THREE.Material).opacity = 0.35;
      this.scene.add(grid);
    }

    this.scene.add(this.modelWrapper);

    this.resizeObserver = new ResizeObserver(() => {
      if (this.disposed) return;
      const w = this.container.clientWidth || 300;
      const h = this.container.clientHeight || 220;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    });
    this.resizeObserver.observe(container);

    this.animate();
  }

  /** Fires with the real voxel count if the model had to wait for the lazy landmark chunk. */
  public onCountReady?: (count: number) => void;
  private pendingModelType: string | null = null;

  public setMonument(
    modelType: string,
    builder: (type: string) => VoxelModelResult = buildVoxelMonument
  ): number {
    while (this.modelWrapper.children.length > 0) {
      this.modelWrapper.remove(this.modelWrapper.children[0]);
    }

    if (!areMonumentModelsLoaded()) {
      this.pendingModelType = modelType;
      ensureMonumentModels()
        .then(() => {
          if (this.disposed || this.pendingModelType !== modelType) return;
          this.pendingModelType = null;
          const count = this.setMonument(modelType, builder);
          this.onCountReady?.(count);
        })
        .catch(() => {});
      return 0;
    }
    this.pendingModelType = null;
    const built = builder(modelType);
    this.currentModel = built;

    // Fit nicely on pedestal regardless of tall spire vs wide bridge/beach diorama
    const bbox = new THREE.Box3().setFromObject(built.group);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bbox.getSize(size);
    bbox.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const scale = 2.2 / maxDim;
    built.group.scale.setScalar(scale);
    // Center horizontally on the pedestal while keeping base flush at y = 0
    built.group.position.set(-center.x * scale, -bbox.min.y * scale, -center.z * scale);

    this.modelWrapper.add(built.group);
    this.controls.target.set(0, Math.min(1.15, size.y * scale * 0.48), 0);
    this.camera.position.set(3.4, 2.5, 3.8);
    this.controls.update();
    this.explodeAmount = 0;
    this.explodeTarget = 0;
    this.applyWireframe();

    return built.voxelCount;
  }

  public setAutoRotate(enabled: boolean) {
    this.controls.autoRotate = enabled;
  }

  public setWireframe(enabled: boolean) {
    this.isWireframe = enabled;
    this.applyWireframe();
  }

  public setExplode(exploded: boolean) {
    this.explodeTarget = exploded ? 1 : 0;
  }

  public setNightLighting(night: boolean) {
    this.isNight = night;
  }

  public resetCamera() {
    this.camera.position.set(3.4, 2.5, 3.8);
    this.controls.update();
  }

  private applyWireframe() {
    if (!this.currentModel) return;
    for (const part of this.currentModel.parts) {
      (part.mesh.material as THREE.MeshStandardMaterial).wireframe = this.isWireframe;
    }
  }

  private animate = () => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);
    const delta = Math.min(this.clock.getDelta(), 0.05);

    // Smooth explode animation for 3D Explore Mode
    if (this.currentModel && Math.abs(this.explodeAmount - this.explodeTarget) > 0.001) {
      this.explodeAmount = THREE.MathUtils.lerp(this.explodeAmount, this.explodeTarget, delta * 5.5);
      for (const part of this.currentModel.parts) {
        part.mesh.position
          .copy(part.basePos)
          .addScaledVector(part.explodeDir, this.explodeAmount * 1.15);
      }
    }

    // Smooth day/night studio lighting
    this.ambientLight.intensity = THREE.MathUtils.lerp(
      this.ambientLight.intensity,
      this.isNight ? 0.25 : 0.88,
      delta * 4
    );
    this.keyLight.intensity = THREE.MathUtils.lerp(
      this.keyLight.intensity,
      this.isNight ? 0.65 : 1.8,
      delta * 4
    );
    this.rimLight.intensity = THREE.MathUtils.lerp(
      this.rimLight.intensity,
      this.isNight ? 2.4 : 0.85,
      delta * 4
    );

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  public dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
