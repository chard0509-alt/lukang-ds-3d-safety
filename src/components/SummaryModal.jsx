import React from 'react';
import { X, Download, ShieldCheck, AlertTriangle } from 'lucide-react';
import {
  FLOORS,
  BUILDING_META,
  SAFETY_STANDARDS,
  getOpeningArea,
  getBuildingSummary
} from '../data/buildingData';

export default function SummaryModal({ open, onClose, protectionMap, onJumpToOpening }) {
  if (!open) return null;

  const summary = getBuildingSummary();
  const protectedCount = Object.values(protectionMap).filter(Boolean).length;
  const pct = summary.totalOpenings > 0 ? Math.round((protectedCount / summary.totalOpenings) * 100) : 0;

  const handleExportCSV = () => {
    const headers = [
      '樓層',
      '樓層高程(m)',
      '空間編號',
      '空間名稱',
      '空間面積(m2)',
      '開口編號',
      '開口名稱',
      '開口類型',
      '開口面積(m2)',
      '墜落高差(m)',
      '職安防護方式',
      '適用法規',
      '目前防護狀態',
      '備註'
    ];
    const rows = [];
    FLOORS.forEach((f) => {
      f.openings.forEach((op) => {
        const sp = f.spaces.find((s) => s.id === op.spaceId);
        const std = SAFETY_STANDARDS[op.protection];
        const status = protectionMap[op.id] ? '已設防護' : '未設防護';
        rows.push([
          f.name,
          f.elevation,
          sp?.code || '',
          sp?.name || '',
          sp?.area || '',
          op.id,
          op.name,
          op.kind === 'edge' ? '樓板臨界邊緣' : op.kind === 'elevator' ? '電梯井' : op.kind === 'stair' ? '樓梯井/側邊' : '樓板預留孔洞',
          getOpeningArea(op),
          op.fallHeight,
          std.label,
          std.regulationTitle,
          status,
          op.note
        ]);
      });
    });

    const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '鹿港變電所_危害預警平台_開口防護統計清冊.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" role="dialog" aria-modal="true" aria-label="全棟開口墜落防護統計清冊" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-brand">
            <div className="brand-logo-wrap modal-logo">
              <img src="./logo.png" alt="品牌 LOGO" className="brand-logo-img" />
            </div>
            <div>
              <h2>鹿港變電所 (D/S)｜危害預警平台・全棟開口防護統計清冊</h2>
              <p>墜落危害辨識與風險控管 BY 張智棋｜圖說依據：{BUILDING_META.drawingRef}</p>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-primary" onClick={handleExportCSV}>
              <Download size={15} /> 匯出 CSV 清冊
            </button>
            <button type="button" className="btn-icon" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="summary-kpi-grid">
          <div className="kpi-card">
            <span className="kpi-label">總計評估空間</span>
            <strong>{summary.totalSpaces} 處</strong>
            <small>合計面積 {summary.totalSpaceArea.toLocaleString()} m²</small>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">預留開口 / 臨邊總數</span>
            <strong>{summary.totalOpenings} 處</strong>
            <small>總影響面積 {summary.totalOpeningArea.toLocaleString()} m²</small>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">三類職安防護配置</span>
            <div className="kpi-pills">
              <span style={{ color: '#f97316' }}>護欄 {summary.byType.guardrail}</span>
              <span style={{ color: '#10b981' }}>安全網+護欄 {summary.byType.safety_net}</span>
              <span style={{ color: '#eab308' }}>覆蓋板 {summary.byType.cover}</span>
            </div>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">目前模擬防護完成率</span>
            <strong style={{ color: pct === 100 ? '#10b981' : '#f59e0b' }}>{pct}%</strong>
            <small>{protectedCount} / {summary.totalOpenings} 處已設防護</small>
          </div>
        </div>

        <div className="modal-table-wrap">
          <table className="summary-table">
            <thead>
              <tr>
                <th>樓層</th>
                <th>空間名稱 (面積)</th>
                <th>開口名稱</th>
                <th>面積 (m²)</th>
                <th>墜落落差</th>
                <th>法定防護方式</th>
                <th>狀態</th>
                <th>定位</th>
              </tr>
            </thead>
            <tbody>
              {FLOORS.flatMap((f) =>
                f.openings.map((op) => {
                  const sp = f.spaces.find((s) => s.id === op.spaceId);
                  const std = SAFETY_STANDARDS[op.protection];
                  const isProt = Boolean(protectionMap[op.id]);
                  return (
                    <tr key={op.id}>
                      <td><span className="floor-tag">{f.id}</span></td>
                      <td>
                        <div>{sp?.name}</div>
                        <small className="muted">{sp?.area} m²</small>
                      </td>
                      <td>{op.name}</td>
                      <td className="num">{getOpeningArea(op).toFixed(2)}</td>
                      <td className="num">{op.fallHeight} m</td>
                      <td>
                        <span className="type-pill" style={{ background: std.badgeBg, color: std.color }}>
                          {std.shortLabel}
                        </span>
                      </td>
                      <td>
                        {isProt ? (
                          <span className="status-ok"><ShieldCheck size={14} /> 已防護</span>
                        ) : (
                          <span className="status-warn"><AlertTriangle size={14} /> 未防護</span>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-mini"
                          onClick={() => {
                            onJumpToOpening(f.id, op);
                            onClose();
                          }}
                        >
                          進入查看
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
