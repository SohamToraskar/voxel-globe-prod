import * as THREE from 'three';
import {
  areMonumentModelsLoaded,
  buildVoxelMonument,
  ensureMonumentModels,
  VoxelModelResult,
} from './voxelModels';

type ThumbnailCallback = (dataUrl: string) => void;

interface QueueItem {
  modelType: string;
  callbacks: Set<ThumbnailCallback>;
}

const THUMB_SIZE = 128;
const MAX_PER_FRAME = 3;

class VoxelThumbnailRenderer {
  private cache = new Map<string, string>();
  private queue: QueueItem[] = [];
  private queuedByType = new Map<string, QueueItem>();
  private rafId: number | null = null;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private modelWrapper: THREE.Group | null = null;
  private initFailed = false;

  public getCached(modelType: string): string | undefined {
    return this.cache.get(modelType);
  }

  public requestThumbnail(modelType: string, callback: ThumbnailCallback): () => void {
    const cached = this.cache.get(modelType);
    if (cached) {
      callback(cached);
      return () => {};
    }

    let item = this.queuedByType.get(modelType);
    if (!item) {
      item = { modelType, callbacks: new Set() };
      this.queuedByType.set(modelType, item);
      this.queue.push(item);
    }
    item.callbacks.add(callback);

    this.scheduleProcessing();

    return () => {
      const existing = this.queuedByType.get(modelType);
      if (!existing) return;
      existing.callbacks.delete(callback);
      if (existing.callbacks.size === 0) {
        this.queuedByType.delete(modelType);
        const idx = this.queue.indexOf(existing);
        if (idx !== -1) this.queue.splice(idx, 1);
      }
    };
  }

  private ensureRenderer(): boolean {
    if (this.initFailed) return false;
    if (this.renderer && this.scene && this.camera && this.modelWrapper) return true;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = THUMB_SIZE;
      canvas.height = THUMB_SIZE;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'default',
      });
      renderer.setSize(THUMB_SIZE, THUMB_SIZE, false);
      renderer.setPixelRatio(1);
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.24;

      const scene = new THREE.Scene();

      // Studio lighting tailored for crisp, vibrant small-scale voxel readability
      const ambient = new THREE.AmbientLight(0xe0f2fe, 0.96);
      scene.add(ambient);

      const hemi = new THREE.HemisphereLight(0xf0f9ff, 0x1e3a5f, 0.45);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
      keyLight.position.set(5, 8, 5.5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
      fillLight.position.set(-5, 3.5, -4);
      scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xf59e0b, 0.85, 16);
      rimLight.position.set(0, 3.4, -3.6);
      scene.add(rimLight);

      // Subtle dark voxel base disc under the model for grounded depth
      const pedGeo = new THREE.CylinderGeometry(1.32, 1.42, 0.1, 24);
      const pedMat = new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.45,
        metalness: 0.55,
      });
      const pedestal = new THREE.Mesh(pedGeo, pedMat);
      pedestal.position.y = -0.05;
      scene.add(pedestal);

      const ringGeo = new THREE.RingGeometry(1.34, 1.43, 36);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.004;
      scene.add(ring);

      const modelWrapper = new THREE.Group();
      scene.add(modelWrapper);

      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

      this.renderer = renderer;
      this.scene = scene;
      this.camera = camera;
      this.modelWrapper = modelWrapper;
      return true;
    } catch {
      this.initFailed = true;
      return false;
    }
  }

  private scheduleProcessing() {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(this.processBatch);
  }

  private processBatch = () => {
    this.rafId = null;
    if (this.queue.length === 0) return;

    // Wait for the lazy landmark model chunk, then resume the thumbnail queue
    if (!areMonumentModelsLoaded()) {
      ensureMonumentModels()
        .then(() => this.scheduleProcessing())
        .catch(() => {});
      return;
    }

    if (!this.ensureRenderer()) {
      this.queue.length = 0;
      this.queuedByType.clear();
      return;
    }

    let processed = 0;
    while (processed < MAX_PER_FRAME && this.queue.length > 0) {
      const item = this.queue.shift()!;
      this.queuedByType.delete(item.modelType);

      let url = this.cache.get(item.modelType);
      if (!url) {
        url = this.renderModel(item.modelType);
        if (url) {
          this.cache.set(item.modelType, url);
        }
      }

      if (url) {
        for (const cb of item.callbacks) {
          cb(url);
        }
      }
      processed++;
    }

    if (this.queue.length > 0) {
      this.scheduleProcessing();
    }
  };

  private renderModel(modelType: string): string {
    if (!this.renderer || !this.scene || !this.camera || !this.modelWrapper) return '';

    let built: VoxelModelResult | null = null;
    try {
      built = buildVoxelMonument(modelType);

      // Compute bounding box and normalize to fit comfortably on the pedestal
      const bbox = new THREE.Box3().setFromObject(built.group);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      bbox.getSize(size);
      bbox.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.5);
      const scale = 2.15 / maxDim;
      built.group.scale.setScalar(scale);
      built.group.position.set(
        -center.x * scale,
        -bbox.min.y * scale,
        -center.z * scale
      );

      this.modelWrapper.add(built.group);

      // Fit camera tightly to the scaled bounding sphere so tall towers & wide landscapes both shine
      const fittedBox = new THREE.Box3().setFromObject(built.group);
      const fittedSphere = new THREE.Sphere();
      fittedBox.getBoundingSphere(fittedSphere);

      const targetY = Math.max(0.35, fittedSphere.center.y);
      const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
      const fitDist = Math.max(
        3.25,
        Math.min(5.6, (fittedSphere.radius / Math.sin(fovRad / 2)) * 1.12)
      );

      // Flattering isometric 3/4 view angle
      const dir = new THREE.Vector3(0.74, 0.56, 0.82).normalize();
      this.camera.position.set(
        dir.x * fitDist,
        targetY + dir.y * fitDist * 0.82,
        dir.z * fitDist
      );
      this.camera.lookAt(0, targetY * 0.92, 0);
      this.camera.updateProjectionMatrix();

      this.renderer.render(this.scene, this.camera);
      return this.renderer.domElement.toDataURL('image/png');
    } catch {
      return '';
    } finally {
      if (built) {
        this.modelWrapper.remove(built.group);
        // Dispose per-build materials only (unitBoxGeo is shared across voxelModels)
        const disposedMats = new Set<THREE.Material>();
        built.group.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const mat = obj.material;
            if (Array.isArray(mat)) {
              for (const m of mat) {
                if (!disposedMats.has(m)) {
                  m.dispose();
                  disposedMats.add(m);
                }
              }
            } else if (mat && !disposedMats.has(mat)) {
              mat.dispose();
              disposedMats.add(mat);
            }
          }
        });
      }
    }
  }
}

export const voxelThumbnailRenderer = new VoxelThumbnailRenderer();
