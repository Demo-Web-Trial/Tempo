import { useState } from 'react';
import { Target, AlertTriangle, Briefcase, Activity } from 'lucide-react';

const ASSETS = {
  ES: { name: 'E-mini S&P 500', tickSize: 0.25, tickValue: 12.50 },
  NQ: { name: 'E-mini Nasdaq', tickSize: 0.25, tickValue: 5.00 },
  YM: { name: 'E-mini Dow', tickSize: 1.00, tickValue: 5.00 },
  GC: { name: 'Gold', tickSize: 0.10, tickValue: 10.00 },
  CL: { name: 'Crude Oil', tickSize: 0.01, tickValue: 10.00 }
};

const MISTAKES = ["Overtrading", "Revenge trading", "FOMO", "Early entry", "Late exit"];
const SESSIONS = ["London", "NY AM", "NY PM", "Asia"];

export default function FuturesJournal() {
  const [balance, setBalance] = useState(50000); // Base account size
  
  // Current Trade Draft
  const [asset, setAsset] = useState('ES');
  const [entry, setEntry] = useState('');
  const [exit, setExit] = useState('');
  const [contracts, setContracts] = useState(1);
  const [session, setSession] = useState('NY AM');
  const [mistake, setMistake] = useState('');
  
  // History
  const [trades, setTrades] = useState([]);

  // Live PnL Calculation
  let pnl = 0;
  let ticks = 0;
  if (entry && exit) {
    const assetData = ASSETS[asset];
    const diff = Number(exit) - Number(entry);
    ticks = Math.round(diff / assetData.tickSize);
    pnl = ticks * assetData.tickValue * contracts;
  }

  const handleLogTrade = (e) => {
    e.preventDefault();
    if (!entry || !exit) return;
    
    const newTrade = {
      id: Date.now(),
      asset,
      pnl,
      ticks,
      contracts,
      session,
      mistake,
      date: new Date().toLocaleDateString()
    };
    
    setTrades([newTrade, ...trades]);
    setBalance(prev => prev + pnl);
    
    // Reset easily mutated fields
    setEntry('');
    setExit('');
    setMistake('');
  };

  // Stats
  const winCount = trades.filter(t => t.pnl > 0).length;
  const winRate = trades.length ? Math.round((winCount / trades.length) * 100) : 0;

  return (
    <div className="futures-journal-container fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2><Activity size={24} style={{display: 'inline', marginRight: '8px'}}/> Futures Journal</h2>
        <div className="glow-box" style={{ padding: '8px 16px', borderRadius: '8px', color: '#10B981', fontWeight: 'bold' }}>
          Live Balance: ${balance.toLocaleString()}
        </div>
      </div>

      <div className="journal-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '32px' }}>
        
        {/* Logger Side */}
        <div className="glow-box" style={{ padding: '24px', borderRadius: '16px' }}>
          <h3 style={{ marginBottom: '20px' }}>Log Execution (10s)</h3>
          
          <form onSubmit={handleLogTrade}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Asset</label>
                <select value={asset} onChange={e=>setAsset(e.target.value)} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}>
                  {Object.keys(ASSETS).map(key => <option key={key} value={key}>{key} - {ASSETS[key].name}</option>)}
                </select>
              </div>
              <div>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Contracts</label>
                <input type="number" min="1" value={contracts} onChange={e=>setContracts(Number(e.target.value))} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Entry Price</label>
                <input type="number" step="any" value={entry} onChange={e=>setEntry(e.target.value)} required style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
              <div>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Exit Price</label>
                <input type="number" step="any" value={exit} onChange={e=>setExit(e.target.value)} required style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '8px'}}>Mistake Tracking (1-Tap)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {MISTAKES.map(m => (
                  <button 
                    key={m} 
                    type="button"
                    onClick={() => setMistake(mistake === m ? '' : m)}
                    style={{
                      padding: '6px 12px', 
                      borderRadius: '20px', 
                      fontSize: '11px', 
                      background: mistake === m ? '#cc0000' : '#111', 
                      color: '#fff', 
                      border: '1px solid #333',
                      cursor: 'pointer'
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
              <div>
                <span style={{fontSize: '12px', color: '#888'}}>Live Tick Delta:</span>
                <div style={{fontSize: '18px', fontWeight: 'bold'}}>{ticks} Ticks</div>
              </div>
              <div style={{textAlign: 'right'}}>
                <span style={{fontSize: '12px', color: '#888'}}>PnL Calculation:</span>
                <div style={{fontSize: '22px', fontWeight: 'bold', color: pnl >= 0 ? '#10B981' : '#EF4444'}}>
                  ${pnl.toFixed(2)}
                </div>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{width: '100%'}}>Save Trade</button>
          </form>
        </div>

        {/* Analytics Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="glow-box" style={{ padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
              <p style={{fontSize: '12px', color: '#888'}}>Win Rate</p>
              <h2 style={{color: winRate >= 50 ? '#10B981' : '#fff'}}>{winRate}%</h2>
            </div>
            <div className="glow-box" style={{ padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
              <p style={{fontSize: '12px', color: '#888'}}>Total Executions</p>
              <h2>{trades.length}</h2>
            </div>
          </div>

          <div className="glow-box" style={{ padding: '24px', borderRadius: '16px', flexGrow: 1, overflowY: 'auto', maxHeight: '400px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '15px' }}>Trade History</h3>
            {trades.length === 0 ? (
              <p style={{color: '#666', fontSize: '13px'}}>No trades logged yet.</p>
            ) : (
              <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                {trades.map(t => (
                  <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#111', padding: '12px', borderRadius: '8px', borderLeft: `4px solid ${t.pnl >= 0 ? '#10B981' : '#EF4444'}`}}>
                    <div>
                      <div style={{fontWeight: 'bold', fontSize: '14px', marginBottom: '4px'}}>{t.asset} <span style={{fontSize: '11px', color: '#888', fontWeight: 'normal'}}>• {t.contracts} ct</span></div>
                      {t.mistake && <span style={{fontSize: '10px', background: 'rgba(204,0,0,0.2)', color: '#ff4444', padding: '2px 6px', borderRadius: '4px'}}>{t.mistake}</span>}
                    </div>
                    <div style={{textAlign: 'right'}}>
                      <div style={{fontWeight: 'bold', color: t.pnl >= 0 ? '#10B981' : '#EF4444'}}>${t.pnl.toFixed(2)}</div>
                      <div style={{fontSize: '11px', color: '#888'}}>{t.ticks > 0 ? '+'+t.ticks : t.ticks} Ticks</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
