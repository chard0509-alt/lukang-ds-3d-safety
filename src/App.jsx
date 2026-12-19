import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Footprints,
  Orbit,
  Layers,
  Eye,
  Table2,
  MapPin,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Tag,
  Maximize2
} from 'lucide-react';
import {
  FLOORS,
  SAFETY_STANDARDS,
  getOpeningArea,
  getSpaceStats,
  getBuildingSummary
} from './data/buildingData';
import SceneViewport from './components/SceneViewport';
import Minimap from './components/Minimap';
import SummaryModal from './components/SummaryModal';

function createInitialProtectionMap(defaultState) {
  const map = {};
  FLOORS.forEach((f) => {
    f.openings.forEach((op) => {
      map[op.id] = defaultState;
    });
  });
  return map;
}

export default function App() {
  // Default start at 2F 吊車維修平台 205 in walk mode (immediately showcases dramatic 2F open drop + guardrail before/after!)
  const [viewMode, setViewMode] = useState('orbit');
  const [activeFloorId, setActiveFloorId] = useState('2F');
  const [activeSpaceId, setActiveSpaceId] = useState('2F-205');
  const [cutawayMode, setCutawayMode] = useState('upto'); // 'all' | 'upto' | 'single'
  const [wallMode, setWallMode] = useState('solid'); // 'solid' | 'translucent' | 'hidden'
  const [showLabels, setShowLabels] = useState(true);
  const [protectionMap, setProtectionMap] = useState(() => createInitialProtectionMap(true));
  const [selectedOpeningId, setSelectedOpeningId] = useState('2F-OP-07');
  const [playerPos, setPlayerPos] = useState({ x: 37.6, z: 16.5, yaw: Math.PI * 0.65, floorId: '2F' });
  const [hazardAlert, setHazardAlert] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [teleportRequest, setTeleportRequest] = useState(null);
  const [zoomRequest, setZoomRequest] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1.0);

  const handleZoomStep = useCallback((action) => {
    setZoomRequest({ ts: Date.now(), action });
  }, []);

  const summary = useMemo(() => getBuildingSummary(), []);
  const activeFloor = useMemo(() => FLOORS.find((f) => f.id === activeFloorId) || FLOORS[0], [activeFloorId]);
  const spaceStats = useMemo(
    () => getSpaceStats(activeFloorId, activeSpaceId) || getSpaceStats(activeFloorId, activeFloor.spaces[0].id),
    [activeFloorId, activeSpaceId, activeFloor]
  );

  // Global protection status
  const protectedTotal = useMemo(
    () => Object.values(protectionMap).filter(Boolean).length,
    [protectionMap]
  );
  const isAllProtected = protectedTotal === summary.totalOpenings;

  // Selected opening details
  const selectedOpening = useMemo(() => {
    for (const f of FLOORS) {
      const found = f.openings.find((o) => o.id === selectedOpeningId);
      if (found) return { opening: found, floor: f };
    }
    return null;
  }, [selectedOpeningId]);

  // Toggle all building protection (Before vs After)
  const setAllProtection = useCallback((state) => {
    setProtectionMap(createInitialProtectionMap(state));
  }, []);

  // Toggle current space protection only
  const toggleSpaceProtection = useCallback((state) => {
    if (!spaceStats) return;
    setProtectionMap((prev) => {
      const next = { ...prev };
      spaceStats.openings.forEach((op) => {
        next[op.id] = state;
      });
      return next;
    });
  }, [spaceStats]);

  // Toggle single opening protection
  const toggleSingleOpening = useCallback((opId) => {
    setProtectionMap((prev) => ({ ...prev, [opId]: !prev[opId] }));
  }, []);

  // Enter space in first-person walk mode
  const enterSpace = useCallback((floorId, spaceId, forceWalk = true) => {
    const floor = FLOORS.find((f) => f.id === floorId);
    const space = floor?.spaces.find((s) => s.id === spaceId);
    if (!floor || !space) return;

    setActiveFloorId(floorId);
    setActiveSpaceId(spaceId);
    if (forceWalk) {
      setViewMode('walk');
      setCutawayMode('all');
      setTeleportRequest({
        ts: Date.now(),
        mode: 'walk',
        floorId,
        spaceId,
        x: space.spawn.x,
        z: space.spawn.z,
        yaw: space.spawn.yaw
      });
    } else {
      const cx = (space.bounds.x1 + space.bounds.x2) / 2;
      const cz = (space.bounds.z1 + space.bounds.z2) / 2;
      setTeleportRequest({
        ts: Date.now(),
        mode: 'orbit',
        targetX: cx,
        targetY: floor.elevation + 1.0,
        targetZ: cz,
        camX: cx - 14,
        camY: floor.elevation + 16,
        camZ: cz + 18
      });
    }

    const firstOp = floor.openings.find((o) => o.spaceId === spaceId);
    if (firstOp) setSelectedOpeningId(firstOp.id);
  }, []);

  // Switch floor
  const handleSelectFloor = useCallback((floorId) => {
    const floor = FLOORS.find((f) => f.id === floorId);
    if (!floor) return;
    const firstSpace = floor.spaces[0];
    setActiveFloorId(floorId);
    setActiveSpaceId(firstSpace.id);

    if (viewMode === 'walk') {
      setTeleportRequest({
        ts: Date.now(),
        mode: 'walk',
        floorId,
        spaceId: firstSpace.id,
        x: firstSpace.spawn.x,
        z: firstSpace.spawn.z,
        yaw: firstSpace.spawn.yaw
      });
    } else {
      setCutawayMode(floorId === 'RF' ? 'all' : 'upto');
      setTeleportRequest({
        ts: Date.now(),
        mode: 'orbit',
        targetX: 29.5,
        targetY: floor.elevation + 1.2,
        targetZ: 14.0,
        camX: 6,
        camY: floor.elevation + 24,
        camZ: 44
      });
    }
    const firstOp = floor.openings[0];
    if (firstOp) setSelectedOpeningId(firstOp.id);
  }, [viewMode]);

  // Focus / jump directly to a specific opening
  const handleJumpToOpening = useCallback((floorId, op) => {
    const floor = FLOORS.find((f) => f.id === floorId);
    if (!floor) return;
    setActiveFloorId(floorId);
    setActiveSpaceId(op.spaceId);
    setSelectedOpeningId(op.id);

    const sp = floor.spaces.find((s) => s.id === op.spaceId);
    let ox = op.x;
    let oz = op.z;
    if (op.kind === 'edge' && op.segments?.length) {
      ox = (op.segments[0].x1 + op.segments[0].x2) / 2;
      oz = (op.segments[0].z1 + op.segments[0].z2) / 2;
    }

    if (viewMode === 'walk' && sp) {
      const yaw = Math.atan2(sp.spawn.x - ox, sp.spawn.z - oz);
      setTeleportRequest({
        ts: Date.now(),
        mode: 'walk',
        floorId,
        spaceId: op.spaceId,
        x: sp.spawn.x,
        z: sp.spawn.z,
        yaw
      });
    } else {
      setCutawayMode(floorId === 'RF' ? 'all' : 'upto');
      setTeleportRequest({
        ts: Date.now(),
        mode: 'orbit',
        targetX: ox,
        targetY: floor.elevation + 0.5,
        targetZ: oz,
        camX: ox - 7,
        camY: floor.elevation + 9,
        camZ: oz + 9
      });
    }
  }, [viewMode]);

  // Switch between walk and orbit
  const handleModeSwitch = useCallback((nextMode) => {
    setViewMode(nextMode);
    if (nextMode === 'walk') {
      const sp = activeFloor.spaces.find((s) => s.id === activeSpaceId) || activeFloor.spaces[0];
      setCutawayMode('all');
      setTeleportRequest({
        ts: Date.now(),
        mode: 'walk',
        floorId: activeFloor.id,
        spaceId: sp.id,
        x: sp.spawn.x,
        z: sp.spawn.z,
        yaw: sp.spawn.yaw
      });
    } else {
      document.exitPointerLock?.();
      setHazardAlert(null);
      setCutawayMode(activeFloor.id === 'RF' ? 'all' : 'upto');
      setTeleportRequest({
        ts: Date.now(),
        mode: 'orbit',
        targetX: 29.5,
        targetY: activeFloor.elevation + 1.5,
        targetZ: 14.0,
        camX: -10,
        camY: activeFloor.elevation + 24,
        camZ: 45
      });
    }
  }, [activeFloor, activeSpaceId]);

  // Reset full building exterior view
  const handleExteriorOverview = useCallback(() => {
    setViewMode('orbit');
    setCutawayMode('all');
    setWallMode('solid');
    setHazardAlert(null);
    setTeleportRequest({
      ts: Date.now(),
      mode: 'orbit',
      targetX: 29.2,
      targetY: 7.0,
      targetZ: 13.0,
      camX: -16,
      camY: 22,
      camZ: 48
    });
  }, []);

  // Keyboard shortcuts: F = toggle all protection, V = toggle walk/orbit, Q/E = down/up floor, +/-/0 = zoom
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'KeyF') {
        setAllProtection(!isAllProtected);
      } else if (e.code === 'KeyV') {
        handleModeSwitch(viewMode === 'walk' ? 'orbit' : 'walk');
      } else if (e.code === 'KeyE' || e.code === 'KeyQ') {
        const idx = FLOORS.findIndex((f) => f.id === activeFloorId);
        const nextIdx = e.code === 'KeyE' ? Math.min(FLOORS.length - 1, idx + 1) : Math.max(0, idx - 1);
        if (nextIdx !== idx) handleSelectFloor(FLOORS[nextIdx].id);
      } else if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') {
        handleZoomStep('in');
      } else if (e.key === '-' || e.code === 'NumpadSubtract') {
        handleZoomStep('out');
      } else if (e.key === '0' || e.code === 'Numpad0') {
        handleZoomStep('reset');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isAllProtected, viewMode, activeFloorId, setAllProtection, handleModeSwitch, handleSelectFloor, handleZoomStep]);

  const handleSelectOpeningFrom3D = useCallback((opId) => {
    setSelectedOpeningId(opId);
    for (const f of FLOORS) {
      const found = f.openings.find((o) => o.id === opId);
      if (found) {
        setActiveFloorId(f.id);
        setActiveSpaceId(found.spaceId);
        break;
      }
    }
    setRightOpen(true);
  }, []);

  const spaceProtectedCount = spaceStats
    ? spaceStats.openings.filter((o) => protectionMap[o.id]).length
    : 0;

  return (
    <div className="app-shell">
      {/* 3D Interactive Viewport */}
      <SceneViewport
        viewMode={viewMode}
        activeFloorId={activeFloorId}
        cutawayMode={cutawayMode}
        wallMode={wallMode}
        showLabels={showLabels}
        protectionMap={protectionMap}
        selectedOpeningId={selectedOpeningId}
        teleportRequest={teleportRequest}
        zoomRequest={zoomRequest}
        rightPanelOpen={rightOpen}
        onSelectOpening={handleSelectOpeningFrom3D}
        onPlayerMove={setPlayerPos}
        onSpaceChange={(spId) => setActiveSpaceId(spId)}
        onHazardAlert={setHazardAlert}
        onZoomChange={setZoomLevel}
        onZoomStep={handleZoomStep}
      />

      {/* Top Game HUD Header */}
      <header className="top-hud">
        <div className="brand-block">
          <div className="brand-logo-wrap">
            <img src="./logo.png" alt="品牌 LOGO" className="brand-logo-img" />
          </div>
          <div className="brand-text">
            <h1>鹿港變電所 (D/S)｜3D 視覺化建物虛擬實境漫遊-危害預警平台</h1>
            <p>墜落危害辨識與風險控管 BY 張智棋</p>
          </div>
        </div>

        {/* Main Before / After Protection Switch */}
        <div className="protection-master-switch">
          <button
            type="button"
            className={`switch-btn danger ${!isAllProtected && protectedTotal === 0 ? 'active' : ''}`}
            onClick={() => setAllProtection(false)}
          >
            <ShieldAlert size={16} /> 防護前（未設防護）
          </button>
          <button
            type="button"
            className={`switch-btn safe ${isAllProtected ? 'active' : ''}`}
            onClick={() => setAllProtection(true)}
          >
            <ShieldCheck size={16} /> 防護後（職安合規）
          </button>
          <span className="hotkey-badge" title="按鍵盤 F 快速切換">F</span>
        </div>

        {/* Camera & Cutaway Tools */}
        <div className="toolbar-group">
          <button
            type="button"
            className={`tool-btn ${viewMode === 'walk' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('walk')}
            title="第一人稱進入建物空間漫遊 (快捷鍵 V)"
          >
            <Footprints size={15} /> 第一人稱漫遊
          </button>
          <button
            type="button"
            className={`tool-btn ${viewMode === 'orbit' ? 'active' : ''}`}
            onClick={() => handleModeSwitch('orbit')}
            title="軌道俯視與剖切檢視 (快捷鍵 V)"
          >
            <Orbit size={15} /> 鳥瞰檢視
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={handleExteriorOverview}
            title="檢視完整外觀配色"
          >
            <Maximize2 size={15} /> 全棟外觀
          </button>
          <button
            type="button"
            className="tool-btn accent"
            onClick={() => setShowSummary(true)}
          >
            <Table2 size={15} /> 全棟統計 ({summary.totalOpenings})
          </button>
        </div>
      </header>

      {/* Proximity Unprotected Fall Hazard Alert Banner */}
      {viewMode === 'walk' && hazardAlert && (
        <div className="hazard-banner">
          <AlertTriangle size={20} />
          <div>
            <strong>高墜落風險警示！</strong>
            <span>
              距離「{hazardAlert.op.name}」僅 {hazardAlert.dist.toFixed(1)} m（墜落落差 {hazardAlert.op.fallHeight} m，尚未設置防護）
            </span>
          </div>
          <button type="button" onClick={() => setAllProtection(true)}>
            立即啟用防護 (F)
          </button>
        </div>
      )}

      {/* Left Sidebar: Floor & Space Navigation */}
      <aside className={`side-panel left ${leftOpen ? 'open' : 'collapsed'}`}>
        <button
          type="button"
          className="collapse-tab left-tab"
          onClick={() => setLeftOpen((v) => !v)}
          title={leftOpen ? '收合空間導覽' : '展開空間導覽'}
        >
          {leftOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="panel-inner">
          {/* Floor Selector */}
          <div className="section-title">
            <Layers size={15} /> 樓層選擇（快捷鍵 Q / E）
          </div>
          <div className="floor-tabs">
            {FLOORS.map((f) => {
              const fProt = f.openings.filter((o) => protectionMap[o.id]).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`floor-btn ${activeFloorId === f.id ? 'active' : ''}`}
                  onClick={() => handleSelectFloor(f.id)}
                >
                  <strong>{f.id}</strong>
                  <span>{fProt}/{f.openings.length}</span>
                </button>
              );
            })}
          </div>

          {/* Display Controls */}
          <div className="display-controls">
            <div className="ctrl-row">
              <span><Eye size={13} /> 實牆</span>
              <div className="seg-group">
                <button
                  type="button"
                  className={wallMode === 'solid' ? 'active' : ''}
                  onClick={() => setWallMode('solid')}
                >實牆</button>
                <button
                  type="button"
                  className={wallMode === 'translucent' ? 'active' : ''}
                  onClick={() => setWallMode('translucent')}
                >透視</button>
                <button
                  type="button"
                  className={wallMode === 'hidden' ? 'active' : ''}
                  onClick={() => setWallMode('hidden')}
                >取消實牆</button>
              </div>
            </div>
            {wallMode === 'hidden' && (
              <div className="ext-wall-notice">
                已取消實牆：外牆邊緣與電梯井已自動改設護欄
              </div>
            )}
            <div className="ctrl-row">
              <span><Layers size={13} /> 剖切</span>
              <div className="seg-group">
                <button
                  type="button"
                  className={cutawayMode === 'all' ? 'active' : ''}
                  onClick={() => setCutawayMode('all')}
                >全棟</button>
                <button
                  type="button"
                  className={cutawayMode === 'upto' ? 'active' : ''}
                  onClick={() => setCutawayMode('upto')}
                >至本層</button>
                <button
                  type="button"
                  className={cutawayMode === 'single' ? 'active' : ''}
                  onClick={() => setCutawayMode('single')}
                >單層</button>
              </div>
            </div>
            <label className="label-toggle">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
              />
              <Tag size={13} /> 顯示 3D 空間名稱標牌
            </label>
          </div>

          {/* Spaces List on Active Floor */}
          <div className="section-title">
            <MapPin size={15} /> {activeFloor.name} 空間導覽（點擊進入）
          </div>
          <div className="floor-meta-note">
            樓高 {activeFloor.height}m｜FL {activeFloor.elevation >= 0 ? `+${activeFloor.elevation.toFixed(1)}` : activeFloor.elevation.toFixed(1)}m｜核定面積 {activeFloor.officialArea} m²
          </div>

          <div className="space-list">
            {activeFloor.spaces.map((sp) => {
              const ops = activeFloor.openings.filter((o) => o.spaceId === sp.id);
              const opArea = ops.reduce((s, o) => s + getOpeningArea(o), 0);
              const protCnt = ops.filter((o) => protectionMap[o.id]).length;
              const isAct = sp.id === activeSpaceId;
              return (
                <div
                  key={sp.id}
                  className={`space-item ${isAct ? 'active' : ''}`}
                  onClick={() => enterSpace(activeFloor.id, sp.id, true)}
                >
                  <div className="space-item-top">
                    <span className="space-name">{sp.name}</span>
                    <span className="enter-chip">進入</span>
                  </div>
                  <div className="space-item-meta">
                    <span>空間 {sp.area} m²</span>
                    <span>開口 {ops.length} 處 ({opArea.toFixed(1)} m²)</span>
                    <span className={protCnt === ops.length ? 'txt-safe' : 'txt-danger'}>
                      {ops.length === 0 ? '無開口' : protCnt === ops.length ? '已防護' : `缺 ${ops.length - protCnt} 處`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Right Sidebar: Current Space & Opening Info HUD */}
      <aside className={`side-panel right ${rightOpen ? 'open' : 'collapsed'}`}>
        <button
          type="button"
          className="collapse-tab right-tab"
          onClick={() => setRightOpen((v) => !v)}
          title={rightOpen ? '收合開口資訊' : '展開開口資訊'}
        >
          {rightOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        <div className="panel-inner">
          {spaceStats && (
            <>
              <div className="space-hud-card">
                <div className="space-hud-badge">
                  <span>{spaceStats.floor.name}</span>
                  <span>編號 {spaceStats.space.code}</span>
                </div>
                <h3>{spaceStats.space.name}</h3>
                <p className="space-desc">{spaceStats.space.note}</p>

                <div className="metrics-grid">
                  <div className="metric-box">
                    <label>空間面積</label>
                    <strong>{spaceStats.space.area} <em>m²</em></strong>
                  </div>
                  <div className="metric-box">
                    <label>預留開口數</label>
                    <strong>{spaceStats.count} <em>處</em></strong>
                  </div>
                  <div className="metric-box">
                    <label>開口總面積</label>
                    <strong>{spaceStats.totalOpeningArea} <em>m²</em></strong>
                  </div>
                </div>

                <div className="type-breakdown">
                  <span style={{ color: '#f97316' }}>護欄 {spaceStats.byType.guardrail}</span>
                  <span style={{ color: '#10b981' }}>安全網+護欄 {spaceStats.byType.safety_net}</span>
                  <span style={{ color: '#eab308' }}>覆蓋板 {spaceStats.byType.cover}</span>
                </div>

                {spaceStats.count > 0 && (
                  <div className="space-toggle-row">
                    <button
                      type="button"
                      className={`mini-switch ${spaceProtectedCount === 0 ? 'active-danger' : ''}`}
                      onClick={() => toggleSpaceProtection(false)}
                    >
                      本空間防護前
                    </button>
                    <button
                      type="button"
                      className={`mini-switch ${spaceProtectedCount === spaceStats.count ? 'active-safe' : ''}`}
                      onClick={() => toggleSpaceProtection(true)}
                    >
                      本空間防護後 ({spaceProtectedCount}/{spaceStats.count})
                    </button>
                  </div>
                )}
              </div>

              {/* Openings List in Current Space */}
              <div className="section-title">本空間開口防護清單（點擊聚焦）</div>
              <div className="opening-list">
                {spaceStats.openings.length === 0 ? (
                  <div className="empty-box">此空間無樓板墜落預留開口</div>
                ) : (
                  spaceStats.openings.map((op) => {
                    const std = SAFETY_STANDARDS[op.protection];
                    const isProt = Boolean(protectionMap[op.id]);
                    const isSel = op.id === selectedOpeningId;
                    return (
                      <div
                        key={op.id}
                        className={`opening-card ${isSel ? 'selected' : ''}`}
                        onClick={() => handleJumpToOpening(spaceStats.floor.id, op)}
                      >
                        <div className="op-top">
                          <span className="type-pill" style={{ background: std.badgeBg, color: std.color }}>
                            {std.shortLabel}
                          </span>
                          <button
                            type="button"
                            className={`state-chip ${isProt ? 'safe' : 'danger'}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSingleOpening(op.id);
                            }}
                            title="點擊單獨切換此開口防護前/後"
                          >
                            {isProt ? '已防護 ⇄' : '未防護 ⇄'}
                          </button>
                        </div>
                        <div className="op-name">{op.name}</div>
                        <div className="op-meta">
                          <span>面積 {getOpeningArea(op).toFixed(2)} m²</span>
                          <span>墜落高差 {op.fallHeight} m</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Selected Opening Regulation Card */}
              {selectedOpening && (
                <div className="regulation-card">
                  <div className="reg-header">
                    <span>台灣職安法規依據</span>
                    <strong>{SAFETY_STANDARDS[selectedOpening.opening.protection].regulationTitle}</strong>
                  </div>
                  <div className="reg-title">{selectedOpening.opening.name}</div>
                  <p className="reg-note">{selectedOpening.opening.note}</p>
                  <ul className="reg-specs">
                    {SAFETY_STANDARDS[selectedOpening.opening.protection].specs.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </aside>

      {/* Bottom-Left Game Minimap + Controls Hint */}
      <div className="bottom-left-hud">
        <Minimap
          activeFloorId={activeFloorId}
          activeSpaceId={activeSpaceId}
          playerPos={playerPos}
          viewMode={viewMode}
          wallMode={wallMode}
          protectionMap={protectionMap}
          selectedOpeningId={selectedOpeningId}
          onSelectOpening={handleSelectOpeningFrom3D}
          onSelectSpace={(fId, sId) => enterSpace(fId, sId, viewMode === 'walk')}
        />
        <div className="controls-hint">
          {viewMode === 'walk' ? (
            <>
              <span><kbd>WASD</kbd> 走動</span>
              <span><kbd>Shift</kbd> 加速</span>
              <span><kbd>拖曳</kbd> 轉頭</span>
              <span><kbd>滾輪/±</kbd> 縮放 ({zoomLevel.toFixed(1)}x)</span>
              <span><kbd>F</kbd> 防護切換</span>
              <span><kbd>Q/E</kbd> 換樓層</span>
            </>
          ) : (
            <>
              <span><kbd>左鍵</kbd> 旋轉</span>
              <span><kbd>右鍵</kbd> 平移</span>
              <span><kbd>滾輪/±</kbd> 縮放</span>
              <span><kbd>點開口</kbd> 檢視</span>
              <span><kbd>F</kbd> 防護切換</span>
            </>
          )}
        </div>
      </div>

      {/* Building-wide Summary & CSV Export Modal */}
      <SummaryModal
        open={showSummary}
        onClose={() => setShowSummary(false)}
        protectionMap={protectionMap}
        onJumpToOpening={handleJumpToOpening}
      />
    </div>
  );
}
