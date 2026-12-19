import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { FLOORS } from '../data/buildingData';
import { buildLukangBuildingScene } from '../three/buildScene';

function findSpaceAt(floorId, x, z) {
  const floor = FLOORS.find((f) => f.id === floorId);
  if (!floor) return null;
  // Prefer smaller/more specific space first if bounds overlap (e.g., RF penthouses inside RF platform)
  const matches = floor.spaces.filter(
    (s) => x >= s.bounds.x1 && x <= s.bounds.x2 && z >= s.bounds.z1 && z <= s.bounds.z2
  );
  if (matches.length === 0) return null;
  matches.sort((a, b) => a.area - b.area);
  return matches[0];
}

function getFloorSurfaceY(floorId, x, z) {
  const floor = FLOORS.find((f) => f.id === floorId);
  if (!floor) return 0.6;
  const hitSlab = floor.slabs.find(
    (s) => x >= s.x1 - 0.3 && x <= s.x2 + 0.3 && z >= s.z1 - 0.3 && z <= s.z2 + 0.3
  );
  return floor.elevation + (hitSlab?.yOffset || 0);
}

function distToSegment(px, pz, x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const lenSq = dx * dx + dz * dz;
  if (lenSq === 0) return Math.hypot(px - x1, pz - z1);
  let t = ((px - x1) * dx + (pz - z1) * dz) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), pz - (z1 + t * dz));
}

function findNearestUnprotectedHazard(floorId, x, z, protectionMap, wallMode) {
  const floor = FLOORS.find((f) => f.id === floorId);
  if (!floor) return null;
  let nearest = null;
  let minDist = Infinity;

  for (const op of floor.openings) {
    if (op.requiresNoExteriorWall && wallMode !== 'hidden') continue;
    if ((op.kind === 'elevator' || op.id === 'B1F-OP-01') && wallMode !== 'hidden') continue;
    if (protectionMap[op.id]) continue; // Already protected!
    let dist = Infinity;
    if (op.kind === 'edge' && op.segments) {
      for (const seg of op.segments) {
        const d = distToSegment(x, z, seg.x1, seg.z1, seg.x2, seg.z2);
        if (d < dist) dist = d;
      }
    } else {
      const dx = Math.max(0, Math.abs(x - op.x) - (op.w || 1) / 2);
      const dz = Math.max(0, Math.abs(z - op.z) - (op.d || 1) / 2);
      dist = Math.hypot(dx, dz);
    }
    if (dist < minDist) {
      minDist = dist;
      nearest = { op, dist };
    }
  }

  // Also check cancelled exterior wall edges when unprotected
  if (wallMode === 'hidden' && floor.id !== 'RF') {
    const floorAnyProtected = floor.openings.some((o) => protectionMap[o.id]);
    if (!floorAnyProtected) {
      for (const w of floor.exteriorWalls) {
        const d = distToSegment(x, z, w.x1, w.z1, w.x2, w.z2);
        if (d < minDist) {
          minDist = d;
          nearest = {
            op: {
              id: `${floor.id}-EXT-EDGE`,
              name: `${floor.name} 取消外牆後樓板外緣`,
              fallHeight: Math.max(0.6, floor.elevation)
            },
            dist: d
          };
        }
      }
    }
  }

  return minDist < 2.2 ? nearest : null;
}

export default function SceneViewport({
  viewMode,
  activeFloorId,
  cutawayMode,
  wallMode,
  showLabels,
  protectionMap,
  selectedOpeningId,
  teleportRequest,
  zoomRequest,
  rightPanelOpen,
  onSelectOpening,
  onPlayerMove,
  onSpaceChange,
  onHazardAlert,
  onZoomChange,
  onZoomStep
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const stateRef = useRef({
    viewMode,
    activeFloorId,
    wallMode,
    protectionMap,
    selectedOpeningId,
    fov: 62,
    player: { x: 37.6, y: 5.0 + 1.65, z: 16.5, yaw: Math.PI * 0.65, pitch: -0.18 },
    keys: {},
    dragging: false,
    dragMoved: false,
    lastMouse: { x: 0, y: 0 },
    lastSpaceId: null,
    lastAlertId: null
  });

  // Sync latest props into ref
  useEffect(() => {
    stateRef.current.viewMode = viewMode;
    stateRef.current.activeFloorId = activeFloorId;
    stateRef.current.wallMode = wallMode;
    stateRef.current.protectionMap = protectionMap;
    stateRef.current.selectedOpeningId = selectedOpeningId;
  }, [viewMode, activeFloorId, wallMode, protectionMap, selectedOpeningId]);

  // Initialize Three.js scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#c8dff5');
    scene.fog = new THREE.Fog('#c8dff5', 85, 190);

    const camera = new THREE.PerspectiveCamera(
      62,
      container.clientWidth / container.clientHeight,
      0.1,
      400
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Lighting (bright architectural daylight)
    const hemiLight = new THREE.HemisphereLight('#f0f9ff', '#9ca3af', 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#fffbeb', 1.35);
    sunLight.position.set(45, 68, 52);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 180;
    sunLight.shadow.camera.left = -45;
    sunLight.shadow.camera.right = 55;
    sunLight.shadow.camera.top = 45;
    sunLight.shadow.camera.bottom = -45;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight('#dbeafe', 0.45);
    fillLight.position.set(-40, 28, -35);
    scene.add(fillLight);

    // Build Lukang DS 3D building
    const built = buildLukangBuildingScene(scene);

    // OrbitControls for aerial/inspect mode
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.15;
    controls.minDistance = 4;
    controls.maxDistance = 140;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.target.set(29.2, 6.0, 13.5);
    camera.position.set(-14, 24, 46);
    controls.update();

    sceneRef.current = { scene, camera, renderer, controls, built };

    // Raycaster for opening click selection
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      stateRef.current.dragging = true;
      stateRef.current.dragMoved = false;
      stateRef.current.lastMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const st = stateRef.current;
      if (document.pointerLockElement === renderer.domElement && st.viewMode === 'walk') {
        st.player.yaw -= e.movementX * 0.0024;
        st.player.pitch = Math.max(-1.25, Math.min(1.15, st.player.pitch - e.movementY * 0.0024));
        return;
      }
      if (!st.dragging) return;
      const dx = e.clientX - st.lastMouse.x;
      const dy = e.clientY - st.lastMouse.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) st.dragMoved = true;
      st.lastMouse = { x: e.clientX, y: e.clientY };

      if (st.viewMode === 'walk') {
        st.player.yaw -= dx * 0.0042;
        st.player.pitch = Math.max(-1.25, Math.min(1.15, st.player.pitch - dy * 0.0042));
      }
    };

    const onPointerUp = (e) => {
      const st = stateRef.current;
      const wasClick = st.dragging && !st.dragMoved;
      st.dragging = false;
      if (!wasClick) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);

      const visibleHits = built.allHitMeshes.filter((m) => {
        let cur = m;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      });
      const intersects = raycaster.intersectObjects(visibleHits, false);
      if (intersects.length > 0) {
        const opId = intersects[0].object.userData?.openingId;
        if (opId) onSelectOpening?.(opId);
      }
    };

    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      stateRef.current.keys[e.code] = true;
    };
    const onKeyUp = (e) => {
      stateRef.current.keys[e.code] = false;
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();
    let hudTimer = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = stateRef.current;

      // Pulse unprotected red danger outlines (openings + cancelled exterior wall edges)
      const pulseOpacity = 0.52 + 0.38 * Math.sin(elapsed * 4.2);
      Object.values(built.openingMap).forEach((entry) => {
        if (entry.unprotectedGroup.visible) {
          entry.unprotectedGroup.traverse((ch) => {
            if (ch.isMesh && ch.userData.pulse && ch.material) {
              ch.material.opacity = ch.geometry.type === 'PlaneGeometry' ? pulseOpacity * 0.35 : pulseOpacity;
            }
          });
        }
      });
      Object.values(built.exteriorEdgeGroups).forEach((ext) => {
        if (ext.root.visible && ext.unprotectedGroup.visible) {
          ext.unprotectedGroup.traverse((ch) => {
            if (ch.isMesh && ch.userData.pulse && ch.material) {
              ch.material.opacity = pulseOpacity;
            }
          });
        }
      });

      if (st.viewMode === 'walk') {
        controls.enabled = false;
        const speed = (st.keys['ShiftLeft'] || st.keys['ShiftRight'] ? 9.5 : 4.8) * dt;
        const fwd = new THREE.Vector3(-Math.sin(st.player.yaw), 0, -Math.cos(st.player.yaw));
        const right = new THREE.Vector3(Math.cos(st.player.yaw), 0, -Math.sin(st.player.yaw));

        let mx = 0;
        let mz = 0;
        if (st.keys['KeyW'] || st.keys['ArrowUp']) {
          mx += fwd.x * speed;
          mz += fwd.z * speed;
        }
        if (st.keys['KeyS'] || st.keys['ArrowDown']) {
          mx -= fwd.x * speed;
          mz -= fwd.z * speed;
        }
        if (st.keys['KeyD'] || st.keys['ArrowRight']) {
          mx += right.x * speed;
          mz += right.z * speed;
        }
        if (st.keys['KeyA'] || st.keys['ArrowLeft']) {
          mx -= right.x * speed;
          mz -= right.z * speed;
        }

        const nextX = Math.max(-2, Math.min(60.5, st.player.x + mx));
        const nextZ = Math.max(-2, Math.min(28.0, st.player.z + mz));
        st.player.x = nextX;
        st.player.z = nextZ;

        const targetY = getFloorSurfaceY(st.activeFloorId, nextX, nextZ) + 1.65;
        st.player.y += (targetY - st.player.y) * Math.min(1, dt * 12);

        camera.position.set(st.player.x, st.player.y, st.player.z);
        camera.rotation.order = 'YXZ';
        camera.rotation.y = st.player.yaw;
        camera.rotation.x = st.player.pitch;
        camera.rotation.z = 0;

        hudTimer += dt;
        if (hudTimer > 0.1) {
          hudTimer = 0;
          onPlayerMove?.({
            x: st.player.x,
            z: st.player.z,
            yaw: st.player.yaw,
            floorId: st.activeFloorId
          });

          const sp = findSpaceAt(st.activeFloorId, st.player.x, st.player.z);
          if (sp && sp.id !== st.lastSpaceId) {
            st.lastSpaceId = sp.id;
            onSpaceChange?.(sp.id);
          }

          const hazard = findNearestUnprotectedHazard(
            st.activeFloorId,
            st.player.x,
            st.player.z,
            st.protectionMap,
            st.wallMode
          );
          const alertKey = hazard ? `${hazard.op.id}:${hazard.dist.toFixed(1)}` : null;
          if (alertKey !== st.lastAlertId) {
            st.lastAlertId = alertKey;
            onHazardAlert?.(hazard);
          }
        }
      } else {
        controls.enabled = true;
        controls.update();
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update floor cutaway visibility, wall transparency, labels, protection state, and selection highlight
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    const { built } = ctx;
    const floorOrder = FLOORS.map((f) => f.id);
    const activeIdx = floorOrder.indexOf(activeFloorId);

    FLOORS.forEach((f, idx) => {
      const fGroup = built.floorGroups[f.id];
      if (!fGroup) return;
      if (cutawayMode === 'all') {
        fGroup.visible = true;
      } else if (cutawayMode === 'upto') {
        fGroup.visible = idx <= activeIdx;
      } else if (cutawayMode === 'single') {
        fGroup.visible = idx === activeIdx;
      }
    });

    // Exterior wall, pitched roof & elevator/stair shaft wall display mode: solid / translucent / hidden (取消實牆)
    const extMaterials = [
      built.mats.redBrick,
      built.mats.lightGrey,
      built.mats.midGrey,
      built.mats.terracotta,
      built.mats.roofTile,
      built.mats.roofSoffit,
      built.mats.trimWhite,
      built.mats.shaftWall
    ];
    Object.values(built.exteriorWallGroups).forEach((eg) => {
      eg.visible = wallMode !== 'hidden';
    });
    extMaterials.forEach((m) => {
      m.transparent = wallMode === 'translucent';
      m.opacity = wallMode === 'translucent' ? 0.28 : 1.0;
      m.depthWrite = wallMode !== 'translucent';
      m.needsUpdate = true;
    });

    // Labels visibility
    built.labelSprites.forEach(({ floorId, sprite }) => {
      sprite.visible = showLabels && (cutawayMode === 'all' ? floorId === activeFloorId : true);
    });

    // Protection state per opening
    // Rules:
    // 1. Slab edges with exterior walls do NOT show guardrails until walls are cancelled (wallMode === 'hidden').
    // 2. Elevator shafts use solid RC walls + standard elevator doors when walls are present;
    //    only when solid walls are cancelled (wallMode === 'hidden') do they switch to perimeter guardrails!
    const exteriorCancelled = wallMode === 'hidden';
    Object.entries(built.openingMap).forEach(([opId, entry]) => {
      const isProtected = Boolean(protectionMap[opId]);
      if (entry.data.requiresNoExteriorWall) {
        entry.protectedGroup.visible = false;
        entry.unprotectedGroup.visible = false;
        entry.highlightMesh.visible = exteriorCancelled && selectedOpeningId === opId;
      } else if (entry.shaftEnclosure) {
        // Elevator shaft wall + standard elevator door vs. cancelled wall -> guardrail
        entry.shaftEnclosure.visible = !exteriorCancelled;
        if (entry.railSubGroup) {
          entry.railSubGroup.visible = exteriorCancelled && isProtected;
        }
        if (entry.netSubGroup) {
          entry.netSubGroup.visible = isProtected;
        }
        entry.protectedGroup.visible = isProtected;
        entry.unprotectedGroup.visible = exteriorCancelled && !isProtected;
        entry.highlightMesh.visible = selectedOpeningId === opId;
      } else {
        entry.protectedGroup.visible = isProtected;
        entry.unprotectedGroup.visible = !isProtected;
        entry.highlightMesh.visible = selectedOpeningId === opId;
      }
    });

    // Exterior wall slab-edge guardrails (only active when exterior walls are cancelled)
    const anyProtectedGlobal = Object.values(protectionMap).some(Boolean);
    FLOORS.forEach((f) => {
      const extEdge = built.exteriorEdgeGroups[f.id];
      if (!extEdge) return;
      if (!exteriorCancelled || f.id === 'RF') {
        extEdge.root.visible = false;
      } else {
        const floorProtected = f.openings.length > 0
          ? f.openings.some((o) => protectionMap[o.id])
          : anyProtectedGlobal;
        extEdge.root.visible = true;
        extEdge.protectedGroup.visible = floorProtected;
        extEdge.unprotectedGroup.visible = !floorProtected;
      }
    });

    // Stair flight inner sloped rails follow stair opening protection on that floor
    built.stairRailGroups.forEach(({ floorId, group }) => {
      const floor = FLOORS.find((f) => f.id === floorId);
      const stairOp = floor?.openings.find((o) => o.kind === 'stair');
      group.visible = stairOp ? Boolean(protectionMap[stairOp.id]) : true;
    });
  }, [activeFloorId, cutawayMode, wallMode, showLabels, protectionMap, selectedOpeningId]);

  // Handle teleport / camera focus requests
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx || !teleportRequest) return;
    const { camera, controls } = ctx;
    const st = stateRef.current;

    if (teleportRequest.mode === 'walk') {
      const { x, z, yaw, floorId } = teleportRequest;
      const surfaceY = getFloorSurfaceY(floorId, x, z);
      st.player.x = x;
      st.player.z = z;
      st.player.y = surfaceY + 1.65;
      st.player.yaw = yaw ?? 0;
      st.player.pitch = -0.18;
      st.lastSpaceId = teleportRequest.spaceId || null;
      onPlayerMove?.({ x, z, yaw: st.player.yaw, floorId });
    } else if (teleportRequest.mode === 'orbit') {
      const { targetX, targetY, targetZ, camX, camY, camZ } = teleportRequest;
      st.fov = 62;
      camera.fov = 62;
      camera.updateProjectionMatrix();
      onZoomChange?.(1.0);
      controls.target.set(targetX, targetY, targetZ);
      camera.position.set(camX, camY, camZ);
      controls.update();
    }
  }, [teleportRequest]);

  // Dedicated mouse-wheel zoom listener (works in BOTH walk & orbit modes, survives HMR immediately)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      const ctx = sceneRef.current;
      if (!ctx) return;
      const { camera, controls } = ctx;
      const st = stateRef.current;

      if (st.viewMode === 'walk') {
        e.preventDefault();
        const step = Math.sign(e.deltaY) * 3.5;
        st.fov = Math.max(20, Math.min(84, (st.fov || 62) + step));
        camera.fov = st.fov;
        camera.updateProjectionMatrix();
        onZoomChange?.(Number((62 / st.fov).toFixed(1)));
      } else {
        // Orbit mode: OrbitControls handles zoom smoothly; also sync distance & ensure enabled
        controls.enableZoom = true;
        controls.zoomSpeed = 1.25;
        controls.minDistance = 3.5;
        controls.maxDistance = 145;
        requestAnimationFrame(() => {
          const dist = camera.position.distanceTo(controls.target);
          onZoomChange?.(Number((42 / Math.max(3.5, dist)).toFixed(1)));
        });
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [onZoomChange]);

  // Handle explicit zoom in / zoom out / reset requests from HUD buttons or keyboard +/-/0
  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx || !zoomRequest) return;
    const { camera, controls } = ctx;
    const st = stateRef.current;

    if (st.viewMode === 'walk') {
      if (zoomRequest.action === 'in') {
        st.fov = Math.max(24, st.fov - 8);
      } else if (zoomRequest.action === 'out') {
        st.fov = Math.min(80, st.fov + 8);
      } else if (zoomRequest.action === 'reset') {
        st.fov = 62;
      }
      camera.fov = st.fov;
      camera.updateProjectionMatrix();
      onZoomChange?.(Number((62 / st.fov).toFixed(1)));
    } else {
      const offset = camera.position.clone().sub(controls.target);
      const curDist = offset.length();
      let nextDist = curDist;
      if (zoomRequest.action === 'in') {
        nextDist = Math.max(4, curDist * 0.78);
      } else if (zoomRequest.action === 'out') {
        nextDist = Math.min(135, curDist * 1.28);
      } else if (zoomRequest.action === 'reset') {
        nextDist = 42;
      }
      offset.setLength(nextDist);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      onZoomChange?.(Number((42 / nextDist).toFixed(1)));
    }
  }, [zoomRequest]);

  const handleLockPointer = () => {
    if (stateRef.current.viewMode === 'walk' && sceneRef.current?.renderer?.domElement) {
      sceneRef.current.renderer.domElement.requestPointerLock?.();
    }
  };

  return (
    <div className="viewport-wrapper" ref={containerRef}>
      {viewMode === 'walk' && (
        <>
          <div className="crosshair" aria-hidden="true">
            <span />
          </div>
          <button
            type="button"
            className="fps-lock-btn"
            onClick={handleLockPointer}
            title="進入滑鼠鎖定純 FPS 遊戲模式（按 ESC 解除）"
          >
            🎯 滑鼠鎖定準星（拖曳轉頭・滾輪可放大縮小視角）
          </button>
        </>
      )}
      <div className={`zoom-fab ${rightPanelOpen ? 'shift-left' : ''}`} role="group" aria-label="視角縮放控制">
        <button type="button" onClick={() => onZoomStep?.('in')} title="視角放大（快捷鍵 + 或滾輪上推）">
          ＋
        </button>
        <button type="button" className="zoom-reset" onClick={() => onZoomStep?.('reset')} title="重設預設視角（快捷鍵 0）">
          {viewMode === 'walk' ? '視角' : '縮放'}
        </button>
        <button type="button" onClick={() => onZoomStep?.('out')} title="視角縮小（快捷鍵 - 或滾輪下拉）">
          －
        </button>
      </div>
    </div>
  );
}
