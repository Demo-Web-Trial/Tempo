import { useState } from 'react';
import { ShieldCheck, XCircle, TrendingUp, AlertOctagon, CheckSquare } from 'lucide-react';

export default function ConsistencyCalculator() {
  const [showPresets, setShowPresets] = useState(false);
  const [accountSize, setAccountSize] = useState('');
  const [consistencyRule, setConsistencyRule] = useState('');
  const [profitGoal, setProfitGoal] = useState('');
  
  const [days, setDays] = useState([
    { id: 1, profit: '' }
  ]);

  const [hasChecked, setHasChecked] = useState(false);

  const addDay = () => {
    setDays([...days, { id: Date.now(), profit: '' }]);
    setHasChecked(false);
  };

  const updateDay = (id, val) => {
    // Treat as raw string. User can type normally, backspace leaves it empty.
    setDays(days.map(d => d.id === id ? { ...d, profit: val } : d));
    setHasChecked(false);
  };

  const removeDay = (id) => {
    setDays(days.filter(d => d.id !== id));
    setHasChecked(false);
  };

  const totalMade = days.reduce((sum, d) => sum + (Number(d.profit) || 0), 0);
  const numProfitGoal = Number(profitGoal) || 0;
  const maxDayLimit = numProfitGoal > 0 && Number(consistencyRule) > 0 ? numProfitGoal * (Number(consistencyRule) / 100) : 0;
  const biggestDay = Math.max(...days.map(d => Number(d.profit) || 0), 0);
  
  const isRulePassed = maxDayLimit > 0 && biggestDay <= maxDayLimit && totalMade >= numProfitGoal;

  return (
    <div className="glow-box fade-in" style={{ padding: '32px', borderRadius: '16px', background: 'var(--bg-secondary)' }}>
      <h2 className="golden-text" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-serif)', fontSize: '28px' }}>
        <ShieldCheck size={28} color="var(--golden-main)"/> Consistency Calculator
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        <div>
          <label style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px', minHeight: '22px'}}>
            <span>Account Size ($)</span>
            {showPresets && (
              <div className="preset-pill-group fade-in" style={{ margin: 0, gap: '4px' }}>
                {['25000', '50000', '100000', '150000'].map(size => (
                  <button 
                    key={size}
                    className={`preset-pill ${accountSize === size ? 'active' : ''}`}
                    style={{ padding: '2px 6px', fontSize: '10px' }}
                    onMouseDown={(e) => { e.preventDefault(); setAccountSize(size); setHasChecked(false); setShowPresets(false); }}
                  >
                    {parseInt(size)/1000}K
                  </button>
                ))}
              </div>
            )}
          </label>
          <input type="number" value={accountSize} placeholder="e.g. 50000" onFocus={() => setShowPresets(true)} onBlur={() => setShowPresets(false)} onChange={e=>{setAccountSize(e.target.value); setHasChecked(false);}} style={{width: '100%', padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '8px'}}/>
        </div>
        <div>
          <label style={{display: 'block', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px'}}>Consistency Rule (%)</label>
          <input type="number" value={consistencyRule} placeholder="e.g. 40" onChange={e=>{setConsistencyRule(e.target.value); setHasChecked(false);}} style={{width: '100%', padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '8px'}}/>
        </div>
        <div>
          <label style={{display: 'block', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px'}}>Profit Goal ($)</label>
          <input type="number" value={profitGoal} placeholder="e.g. 3000" onChange={e=>{setProfitGoal(e.target.value); setHasChecked(false);}} style={{width: '100%', padding: '12px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: 'var(--text-main)', borderRadius: '8px'}}/>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Table Side */}
        <div style={{ flex: '1', minWidth: '300px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-serif)' }}>Daily Profits Log</h3>
            <button onClick={addDay} style={{ color: 'var(--text-muted)', fontSize: '13px', borderBottom: '1px solid var(--text-muted)' }}>+ Add Row</button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {days.map((d, i) => (
              <div key={d.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '60px', color: 'var(--text-muted)', fontSize: '13px' }}>Day {i + 1}</div>
                <input 
                  type="text" 
                  value={d.profit} 
                  onChange={(e) => {
                    // Only allow numbers and minus signs
                    if (/^-?\d*$/.test(e.target.value)) {
                      updateDay(d.id, e.target.value);
                    }
                  }}
                  placeholder="0"
                  style={{ flex: 1, padding: '10px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', color: hasChecked && Number(d.profit) > maxDayLimit ? '#EF4444' : 'var(--text-main)', outline: 'none', borderRadius: '6px' }}
                />
                <button onClick={() => removeDay(d.id)} style={{ color: 'var(--text-muted)' }}>✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* Status Side */}
        <div style={{ width: '320px', background: 'var(--bg-tertiary)', borderRadius: '12px', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{color: 'var(--text-muted)', fontSize: '13px'}}>Total PnL logged:</span>
            <strong style={{color: 'var(--text-main)'}}>${totalMade}</strong>
          </div>
          
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{color: 'var(--text-muted)', fontSize: '13px'}}>Max Allowed Day ({consistencyRule}%):</span>
            <strong style={{color: 'var(--text-main)'}}>${maxDayLimit}</strong>
          </div>
          
          <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{color: 'var(--text-muted)', fontSize: '13px'}}>Your Biggest Profit:</span>
            <strong style={{color: hasChecked && biggestDay > maxDayLimit ? '#EF4444' : (hasChecked && biggestDay <= maxDayLimit ? '#10B981' : 'var(--text-main)')}}>${biggestDay}</strong>
          </div>

          <button 
            className="btn-primary" 
            onClick={() => setHasChecked(true)}
            style={{ width: '100%', marginBottom: '16px', display: 'flex', justifyContent: 'center', gap: '8px' }}
          >
            <CheckSquare size={18} /> Check Consistency
          </button>

          {hasChecked && (
            <div className="fade-in" style={{ 
              padding: '16px', 
              borderRadius: '8px', 
              textAlign: 'center',
              border: `1px solid ${isRulePassed ? 'var(--golden-main)' : 'rgba(239, 68, 68, 0.3)'}`,
              background: isRulePassed ? 'rgba(29, 78, 216, 0.05)' : 'rgba(239, 68, 68, 0.05)',
              color: isRulePassed ? 'var(--golden-main)' : '#EF4444',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px'
            }}>
              {isRulePassed ? <ShieldCheck size={32}/> : <AlertOctagon size={32}/>}
              <strong style={{fontSize: '15px'}}>{isRulePassed ? 'Consistency Rule Passed!' : 'Consistency Rule Failed'}</strong>
              <span style={{fontSize: '11px', opacity: 0.8}}>
                {isRulePassed ? "You're cleared for payout! Great job." : "Biggest day exceeds your allowed limit or profit goal not met."}
              </span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
