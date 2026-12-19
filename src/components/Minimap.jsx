import React from 'react';
import { FLOORS, BUILDING_META, SAFETY_STANDARDS } from '../data/buildingData';

export default function Minimap({
  activeFloorId,
  activeSpaceId,
  playerPos,
  viewMode,
  wallMode,
  protectionMap,
  selectedOpeningId,
  onSelectOpening,
  onSelectSpace
}) {
  const floor = FLOORS.find((f) => f.id === activeFloorId);
  if (!floor) return null;

  const padX = 9.5;
  const padY = 6.5;
  const vbW = BUILDING_META.totalWidth + padX * 2;
  const vbH = BUILDING_META.totalDepth + padY * 2;

  const deg = ((-playerPos.yaw * 180) / Math.PI) % 360;

  return (
    <div className="minimap-card">
      <div className="minimap-header">
        <span>🗺️ {floor.name} 平面雷達圖</span>
        <span className="minimap-elev">N↑｜FL {floor.elevation >= 0 ? `+${floor.elevation.toFixed(1)}` : floor.elevation}m</span>
      </div>
      <svg
        className="minimap-svg"
        viewBox={`${-padX} ${-padY} ${vbW} ${vbH}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Surrounding road labels matching site plan */}
        <line x1={-6.5} y1={-5.5} x2={-6.5} y2={BUILDING_META.totalDepth + 5.5} stroke="rgba(148,163,184,0.28)" strokeWidth="3.2" />
        <line x1={-8.5} y1={BUILDING_META.totalDepth + 3.8} x2={BUILDING_META.totalWidth + 8.5} y2={BUILDING_META.totalDepth + 3.8} stroke="rgba(148,163,184,0.28)" strokeWidth="2.8" />
        <line x1={BUILDING_META.totalWidth + 5.8} y1={-5.5} x2={BUILDING_META.totalWidth + 5.8} y2={BUILDING_META.totalDepth + 5.5} stroke="rgba(148,163,184,0.28)" strokeWidth="3.6" />
        <line x1={18} y1={-6.0} x2={BUILDING_META.totalWidth + 7.5} y2={11.5} stroke="rgba(148,163,184,0.24)" strokeWidth="2.2" />

        <text x={-6.5} y={13} fill="#fde047" fontSize="3.1" fontWeight="700" textAnchor="middle" transform="rotate(-90 -6.5 13)">萬壽路(8m)</text>
        <text x={29} y={BUILDING_META.totalDepth + 4.9} fill="#fde047" fontSize="3.1" fontWeight="700" textAnchor="middle">館前街(6m)</text>
        <text x={BUILDING_META.totalWidth + 5.8} y={13} fill="#fde047" fontSize="3.1" fontWeight="700" textAnchor="middle" transform={`rotate(90 ${BUILDING_META.totalWidth + 5.8} 13)`}>復興路(11m)</text>
        <text x={45} y={-2.0} fill="#fde047" fontSize="2.7" fontWeight="700" textAnchor="middle" transform="rotate(20 45 -2.0)">復興路171巷</text>
        {/* Grid axis lines */}
        {BUILDING_META.gridX.map((g) => (
          <line
            key={`gx-${g.label}`}
            x1={g.pos}
            y1={-1}
            x2={g.pos}
            y2={BUILDING_META.totalDepth + 1}
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="0.18"
            strokeDasharray="0.6 0.6"
          />
        ))}
        {BUILDING_META.gridZ.map((g) => (
          <line
            key={`gz-${g.label}`}
            x1={-1}
            y1={g.pos}
            x2={BUILDING_META.totalWidth + 1}
            y2={g.pos}
            stroke="rgba(148,163,184,0.18)"
            strokeWidth="0.18"
            strokeDasharray="0.6 0.6"
          />
        ))}

        {/* Floor slabs */}
        {floor.slabs.map((s) => (
          <rect
            key={s.id}
            x={s.x1}
            y={s.z1}
            width={s.x2 - s.x1}
            height={s.z2 - s.z1}
            fill="rgba(51, 65, 85, 0.72)"
            stroke="#64748b"
            strokeWidth="0.28"
          />
        ))}

        {/* Spaces interactive highlight */}
        {floor.spaces.map((sp) => {
          const isActive = sp.id === activeSpaceId;
          return (
            <rect
              key={sp.id}
              x={sp.bounds.x1}
              y={sp.bounds.z1}
              width={sp.bounds.x2 - sp.bounds.x1}
              height={sp.bounds.z2 - sp.bounds.z1}
              fill={isActive ? 'rgba(56, 189, 248, 0.22)' : 'transparent'}
              stroke={isActive ? '#38bdf8' : 'rgba(148, 163, 184, 0.35)'}
              strokeWidth={isActive ? '0.45' : '0.18'}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectSpace?.(floor.id, sp.id)}
            >
              <title>{sp.name} ({sp.area} m²)</title>
            </rect>
          );
        })}

        {/* Cancelled exterior wall perimeter guardrails on minimap */}
        {wallMode === 'hidden' && floor.id !== 'RF' && (() => {
          const floorProt = floor.openings.some((o) => protectionMap[o.id]);
          const col = floorProt ? '#f97316' : '#ef4444';
          return floor.exteriorWalls.map((w, idx) => (
            <line
              key={`ext-rail-${idx}`}
              x1={w.x1}
              y1={w.z1}
              x2={w.x2}
              y2={w.z2}
              stroke={col}
              strokeWidth="0.65"
              strokeLinecap="round"
            >
              <title>取消外牆之樓板外緣護欄</title>
            </line>
          ));
        })()}

        {/* Openings on this floor */}
        {floor.openings.map((op) => {
          if (op.requiresNoExteriorWall) return null;
          const isProt = Boolean(protectionMap[op.id]);
          const isSel = op.id === selectedOpeningId;
          const color = isProt ? SAFETY_STANDARDS[op.protection].color : '#ef4444';

          if (op.kind === 'edge' && op.segments) {
            return (
              <g
                key={op.id}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOpening?.(op.id);
                }}
              >
                {op.segments.map((seg, idx) => (
                  <line
                    key={idx}
                    x1={seg.x1}
                    y1={seg.z1}
                    x2={seg.x2}
                    y2={seg.z2}
                    stroke={isSel ? '#38bdf8' : color}
                    strokeWidth={isSel ? '1.15' : '0.72'}
                    strokeLinecap="round"
                  />
                ))}
                <title>{op.name}</title>
              </g>
            );
          }

          return (
            <rect
              key={op.id}
              x={op.x - (op.w || 1) / 2}
              y={op.z - (op.d || 1) / 2}
              width={Math.max(0.85, op.w || 1)}
              height={Math.max(0.85, op.d || 1)}
              fill={isProt ? `${color}88` : 'rgba(239, 68, 68, 0.55)'}
              stroke={isSel ? '#38bdf8' : color}
              strokeWidth={isSel ? '0.65' : '0.35'}
              style={{ cursor: 'pointer' }}
              onClick={(e) => {
                e.stopPropagation();
                onSelectOpening?.(op.id);
              }}
            >
              <title>{op.name}</title>
            </rect>
          );
        })}

        {/* Player marker & FOV cone */}
        {viewMode === 'walk' && playerPos.floorId === activeFloorId && (
          <g transform={`translate(${playerPos.x}, ${playerPos.z}) rotate(${deg})`}>
            <path d="M 0 0 L -2.8 -5.5 A 6.2 6.2 0 0 1 2.8 -5.5 Z" fill="rgba(56, 189, 248, 0.35)" />
            <circle cx="0" cy="0" r="1.05" fill="#38bdf8" stroke="#ffffff" strokeWidth="0.35" />
          </g>
        )}
      </svg>
      <div className="minimap-legend">
        <span><i style={{ background: '#ef4444' }} />未防護</span>
        <span><i style={{ background: '#f97316' }} />護欄</span>
        <span><i style={{ background: '#10b981' }} />安全網+護欄</span>
        <span><i style={{ background: '#eab308' }} />覆蓋板</span>
      </div>
    </div>
  );
}
