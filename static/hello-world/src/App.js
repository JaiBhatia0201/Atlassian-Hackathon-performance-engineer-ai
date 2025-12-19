import React, { useEffect, useState } from 'react';
import { invoke } from '@forge/bridge';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    invoke('getIssueStatusHistory').then(setData);
  }, []);

  if (!data) return <div style={{ color: '#fff', padding: '20px' }}>📡 Syncing with Williams Data Center...</div>;

  return (
    <div style={{ padding: '20px', backgroundColor: '#111', color: '#fff', fontFamily: 'sans-serif' }}>
      <h2 style={{ color: '#e10600', textAlign: 'center' }}>🏎️ COMMAND CENTER</h2>

      {/* Performance Score */}
      <div style={{ border: '2px solid #e10600', padding: '15px', textAlign: 'center', marginBottom: '20px', borderRadius: '8px' }}>
        <small style={{ color: '#aaa' }}>CURRENT RACE RATING</small>
        <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#e10600' }}>{data.performanceScore}%</div>
        <p style={{ color: '#00d2ff', fontStyle: 'italic' }}>"{data.raceAdvice}"</p>
      </div>

      {/* Telemetry List */}
      {data.statusHistory.map((change, index) => (
        <div key={index} style={{ borderLeft: `5px solid ${change.statusColor}`, padding: '15px', margin: '10px 0', backgroundColor: '#222', borderRadius: '0 8px 8px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: '#aaa' }}>{change.from} → {change.to.toUpperCase()}</span>
            {change.isDRS && <span style={{ backgroundColor: '#00ff41', color: '#000', padding: '2px 6px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>DRS ACTIVE</span>}
          </div>
          <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginTop: '5px' }}>⏱️ {change.durationHours} Hours</div>
        </div>
      ))}
    </div>
  );
}

export default App;