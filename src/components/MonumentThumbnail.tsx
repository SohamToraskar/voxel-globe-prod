import React, { useEffect, useRef, useState } from 'react';
import { MonumentData } from '../types/globe';
import { voxelThumbnailRenderer } from '../engine/VoxelThumbnailRenderer';

interface MonumentThumbnailProps {
  modelType: string;
  category: MonumentData['category'];
  name: string;
  isSelected?: boolean;
  size?: number;
}

function getBackdropStyle(category: MonumentData['category'], isSelected: boolean): string {
  if (isSelected) {
    return 'radial-gradient(circle at 50% 62%, rgba(56, 189, 248, 0.34) 0%, rgba(12, 26, 54, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
  }
  switch (category) {
    case 'Nature & Beach':
      return 'radial-gradient(circle at 50% 62%, rgba(20, 184, 166, 0.28) 0%, rgba(10, 24, 46, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
    case 'Palace & Temple':
      return 'radial-gradient(circle at 50% 62%, rgba(167, 139, 250, 0.28) 0%, rgba(15, 22, 48, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
    case 'Ancient Wonder':
      return 'radial-gradient(circle at 50% 62%, rgba(245, 158, 11, 0.25) 0%, rgba(16, 23, 44, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
    case 'Tower':
    case 'Modern Icon':
      return 'radial-gradient(circle at 50% 62%, rgba(56, 189, 248, 0.24) 0%, rgba(11, 22, 46, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
    default:
      return 'radial-gradient(circle at 50% 62%, rgba(99, 102, 241, 0.24) 0%, rgba(12, 22, 46, 0.94) 68%, rgba(4, 9, 22, 0.98) 100%)';
  }
}

export const MonumentThumbnail: React.FC<MonumentThumbnailProps> = ({
  modelType,
  category,
  name,
  isSelected = false,
  size = 50,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [src, setSrc] = useState<string | null>(
    () => voxelThumbnailRenderer.getCached(modelType) ?? null
  );
  const [inView, setInView] = useState<boolean>(() =>
    Boolean(voxelThumbnailRenderer.getCached(modelType))
  );

  // Sync if modelType changes
  useEffect(() => {
    const cached = voxelThumbnailRenderer.getCached(modelType);
    if (cached) {
      setSrc(cached);
      setInView(true);
    } else {
      setSrc(null);
      setInView(false);
    }
  }, [modelType]);

  // Observe visibility so offscreen items only render as user scrolls near them
  useEffect(() => {
    if (inView || !hostRef.current) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '160px 0px' }
    );

    observer.observe(hostRef.current);
    return () => observer.disconnect();
  }, [inView, modelType]);

  // Request offscreen 3D voxel snapshot once in view
  useEffect(() => {
    if (!inView || src) return;
    return voxelThumbnailRenderer.requestThumbnail(modelType, (url) => {
      setSrc(url);
    });
  }, [inView, src, modelType]);

  return (
    <div
      ref={hostRef}
      className={`landmark-thumb ${isSelected ? 'selected' : ''}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: getBackdropStyle(category, isSelected),
      }}
      aria-hidden="true"
    >
      <div className="landmark-thumb-grid" />
      {src ? (
        <img
          src={src}
          alt={name}
          className="landmark-thumb-img"
          draggable={false}
        />
      ) : (
        <div className="landmark-thumb-skeleton" />
      )}
    </div>
  );
};
