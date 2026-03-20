import { useState } from 'react';
import { Settings, Calculator, DollarSign } from 'lucide-react';

export default function RiskManager() {
  const [showPresets, setShowPresets] = useState(false);
  const [balance, setBalance] = useState('');
  const [riskPercent, setRiskPercent] = useState('');
  const [stopLossTicks, setStopLossTicks] = useState('');
  const [tickValue, setTickValue] = useState(12.50); // Default ES

  // Calculations
  const numBalance = Number(balance) || 0;
  const numRiskPercent = Number(riskPercent) || 0;
  const numStopLossTicks = Number(stopLossTicks) || 0;

  const riskAmount = numBalance * (numRiskPercent / 100);
  const riskPerContract = numStopLossTicks * tickValue;
  const contractSize = riskPerContract > 0 ? Math.floor(riskAmount / riskPerContract) : 0;

  return (
    <div className="glow-box fade-in" style={{ padding: '32px', borderRadius: '16px', background: 'var(--bg-secondary)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        
        {/* Risk Calculator */}
        <div>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calculator size={20}/> Position Size Calculator
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{flex: 1}}>
                <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '12px', color: '#888', marginBottom: '4px', minHeight: '20px'}}>
                  <span>Account Balance</span>
                  {showPresets && (
                    <div className="preset-pill-group fade-in" style={{ margin: 0, gap: '4px' }}>
                      {['25000', '50000', '100000', '150000'].map(size => (
                        <button 
                          key={size}
                          className={`preset-pill ${String(balance) === size ? 'active' : ''}`}
                          style={{ padding: '2px 6px', fontSize: '10px' }}
                          onMouseDown={(e) => { e.preventDefault(); setBalance(Number(size)); setShowPresets(false); }}
                        >
                          {parseInt(size)/1000}K
                        </button>
                      ))}
                    </div>
                  )}
                </label>
                <input type="number" value={balance} onFocus={() => setShowPresets(true)} onBlur={() => setShowPresets(false)} onChange={e=>setBalance(Number(e.target.value))} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
              <div style={{flex: 1}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Risk (%)</label>
                <input type="number" step="0.1" value={riskPercent} onChange={e=>setRiskPercent(Number(e.target.value))} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{flex: 1}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Tick Value ($)</label>
                <select value={tickValue} onChange={e=>setTickValue(Number(e.target.value))} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}>
                  <option value={12.50}>ES ($12.50)</option>
                  <option value={5.00}>NQ / YM ($5.00)</option>
                  <option value={10.00}>GC / CL ($10.00)</option>
                </select>
              </div>
              <div style={{flex: 1}}>
                <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Stop Loss (Ticks)</label>
                <input type="number" value={stopLossTicks} onChange={e=>setStopLossTicks(Number(e.target.value))} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
              </div>
            </div>
            
            <div style={{ background: 'rgba(29, 78, 216, 0.05)', border: '1px solid rgba(29, 78, 216, 0.2)', padding: '16px', borderRadius: '8px', marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{fontSize: '12px', color: '#888'}}>Max Loss:</div>
                <div style={{fontSize: '18px', color: '#fff', fontWeight: 'bold'}}>${riskAmount.toFixed(2)}</div>
              </div>
              <div style={{textAlign: 'right'}}>
                <div style={{fontSize: '12px', color: '#888'}}>Size Allowed:</div>
                <div style={{fontSize: '24px', color: 'var(--golden-main)', fontWeight: 'bold'}}>{contractSize} Contracts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Profit Split Tracker */}
        <div>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DollarSign size={20}/> Profit Split Tracker
          </h3>
          <ProfitSplitLogic />
        </div>

      </div>
    </div>
  );
}

function ProfitSplitLogic() {
  const [profit, setProfit] = useState('');
  const [split, setSplit] = useState(80); // 80 means 80/20
  
  const numProfit = Number(profit) || 0;
  const traderShare = numProfit * (split / 100);
  const firmShare = numProfit - traderShare;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <div style={{flex: 2}}>
          <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Total Payout / Profit ($)</label>
          <input type="number" placeholder="Enter payout..." value={profit} onChange={e=>setProfit(e.target.value)} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
        </div>
        <div style={{flex: 1}}>
          <label style={{display: 'block', fontSize: '12px', color: '#888', marginBottom: '4px'}}>Trader %</label>
          <input type="number" max="100" min="0" value={split} onChange={e=>setSplit(e.target.value)} style={{width: '100%', padding: '10px', background: '#111', border: '1px solid #333', color: '#fff', borderRadius: '6px'}}/>
        </div>
      </div>
      
      <div style={{ background: '#111', border: '1px solid #333', borderRadius: '8px', overflow: 'hidden', marginTop: '12px' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{fontSize: '13px', color: '#888'}}>Your Cut ({split}%)</span>
          <strong style={{fontSize: '18px', color: 'var(--golden-main)'}}>${traderShare.toFixed(2)}</strong>
        </div>
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{fontSize: '13px', color: '#888'}}>Firm Cut ({100-split}%)</span>
          <strong style={{fontSize: '15px', color: '#EF4444'}}>${firmShare.toFixed(2)}</strong>
        </div>
      </div>
    </div>
  )
}
