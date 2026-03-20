import { useState, useEffect } from 'react';
import { PlusCircle, Download, FileText } from 'lucide-react';
import './SpreadsheetJournal.css';

export default function SpreadsheetJournal() {
  const [showPresets, setShowPresets] = useState(false);
  const [startingBalance, setStartingBalance] = useState(() => {
    const saved = localStorage.getItem('tempo_journal_balance');
    return saved !== null ? saved : '';
  });
  
  const [rows, setRows] = useState(() => {
    const saved = localStorage.getItem('tempo_journal_rows');
    if (saved) {
      try { return JSON.parse(saved); } catch(e){}
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('tempo_journal_balance', startingBalance);
  }, [startingBalance]);

  useEffect(() => {
    localStorage.setItem('tempo_journal_rows', JSON.stringify(rows));
  }, [rows]);

  const addRow = () => {
    const today = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' });
    setRows([...rows, {
      id: Date.now(),
      date: today, time: '', direction: '', ticker: '', entry: '', type: '', ta: '', pattern: '',
      indicators: '', contracts: '', sl: '', tp: '', rr: '', exit: '', costs: '', reason: '',
      riskPct: '', pnl: ''
    }]);
  };

  const updateRow = (id, field, value) => {
    setRows(rows.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const calculateDynamicBalances = () => {
    let currentBal = parseFloat(startingBalance) || 0;
    return rows.map(r => {
      const pnl = parseFloat(r.pnl) || 0;
      currentBal += pnl;
      const accountChange = (pnl / (currentBal - pnl)) * 100;
      return {
        ...r,
        calcBalance: currentBal.toFixed(2),
        accountChange: isNaN(accountChange) || !isFinite(accountChange) ? '0.00' : accountChange.toFixed(2)
      };
    });
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Time', 'Long/Short', 'Ticker', 'Entry Price', 'Type', 'TA', 'Pattern', 'Indicators', 'Contracts', 'Stop Loss', 'Take Profit', 'RR', 'Exit', 'Costs', 'Reason', 'Risk', 'P/L'];
    const csvContent = [headers.join(',')].concat(rows.map(r => [
      r.date, r.time, r.direction, r.ticker, r.entry, r.type, r.ta, r.pattern, r.indicators, r.contracts, r.sl, r.tp, r.rr, r.exit, r.costs, r.reason, r.riskPct, r.pnl
    ].map(v => `"${v || ''}"`).join(','))).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Tempo_Journal_${new Date().toLocaleDateString().replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToTXT = () => {
    const txtContent = rows.map(r => `Date: ${r.date} | Ticker: ${r.ticker} | P/L: $${r.pnl} | Reason: ${r.reason}`).join('\n');
    const blob = new Blob([txtContent], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Tempo_Journal_${new Date().toLocaleDateString().replace(/\//g, '-')}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const computedRows = calculateDynamicBalances();
  const totalPnl = computedRows.reduce((sum, r) => sum + (parseFloat(r.pnl) || 0), 0);

  return (
    <div className="spreadsheet-container fade-in">
      <div className="spreadsheet-header">
        <h2 style={{fontFamily: 'var(--font-serif)', fontSize: '24px'}}>Trade Log</h2>
        
        <div className="balance-config" style={{ display: 'flex', margin: '0' }}>
          <div className="config-box" style={{ position: 'relative' }}>
            <span className="config-label">Starting Account Balance</span>
            <input 
              id="journal-account-input"
              type="number" 
              className="config-input highlight-yellow" 
              value={startingBalance} 
              placeholder="e.g 50000"
              onFocus={() => setShowPresets(true)}
              onBlur={() => setShowPresets(false)}
              onChange={e => setStartingBalance(e.target.value)}
              style={{ width: '100%', boxSizing: 'border-box' }}
            />
            {showPresets && (
              <div className="preset-pill-group fade-in" style={{ position: 'absolute', top: '100%', left: '0', background: '#111', border: '1px solid #333', padding: '8px', zIndex: 10, display: 'flex', gap: '4px', marginTop: '4px', borderRadius: '6px' }}>
                {['25000', '50000', '100000', '150000'].map(size => (
                  <button 
                    key={size}
                    className={`preset-pill ${startingBalance === size ? 'active' : ''}`}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setStartingBalance(size);
                      setShowPresets(false);
                    }}
                  >
                    {parseInt(size)/1000}K
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="config-box">
            <span className="config-label">Closed Position P/L</span>
            <div className="config-value">${totalPnl.toFixed(2)}</div>
          </div>
          <div className="config-box">
            <span className="config-label">Current Account Balance</span>
            <div className="config-value">${((parseFloat(startingBalance) || 0) + totalPnl).toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="table-scroll-wrapper">
        <table className="excel-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Long / Short</th>
              <th>Ticker</th>
              <th>Entry Price</th>
              <th>Type of Trade</th>
              <th>TA to Enter</th>
              <th>Pattern</th>
              <th>TA Indicators Used</th>
              <th className="highlight-col">Account Balance</th>
              <th>No. of Contracts</th>
              <th>Stop Loss Price</th>
              <th>Take Profit Price</th>
              <th>Planned R:R</th>
              <th>Actual Exit Price</th>
              <th>Trade Costs</th>
              <th>Exit Reason</th>
              <th>% of Account Risked</th>
              <th>Closed Position P/L</th>
              <th>Account Change %</th>
            </tr>
          </thead>
          <tbody>
            {computedRows.map((r, i) => (
              <tr key={r.id}>
                <td><input value={r.date} onChange={e=>updateRow(r.id, 'date', e.target.value)}/></td>
                <td><input value={r.time} onChange={e=>updateRow(r.id, 'time', e.target.value)}/></td>
                <td>
                  <select value={r.direction} onChange={e=>updateRow(r.id, 'direction', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="Long">Long</option>
                    <option value="Short">Short</option>
                  </select>
                </td>
                <td>
                  <select value={r.ticker} onChange={e=>updateRow(r.id, 'ticker', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="ES">ES</option>
                    <option value="NQ">NQ</option>
                    <option value="YM">YM</option>
                    <option value="GC">GC</option>
                    <option value="CL">CL</option>
                    <option value="RTY">RTY</option>
                  </select>
                </td>
                <td><input value={r.entry} onChange={e=>updateRow(r.id, 'entry', e.target.value)}/></td>
                <td>
                  <select value={r.type} onChange={e=>updateRow(r.id, 'type', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="Scalp">Scalp</option>
                    <option value="Day Trade">Day Trade</option>
                    <option value="Swing">Swing</option>
                  </select>
                </td>
                <td>
                  <select value={r.ta} onChange={e=>updateRow(r.id, 'ta', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="IFVG">IFVG</option>
                    <option value="FVG">FVG</option>
                    <option value="OB">Order Block</option>
                    <option value="BPR">BPR</option>
                    <option value="Liquidity Sweep">Liquidity Sweep</option>
                  </select>
                </td>
                <td>
                  <select value={r.pattern} onChange={e=>updateRow(r.id, 'pattern', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="Continuation">Continuation</option>
                    <option value="Reversal">Reversal</option>
                    <option value="MMXM">Market Maker Model</option>
                  </select>
                </td>
                <td><input value={r.indicators} onChange={e=>updateRow(r.id, 'indicators', e.target.value)}/></td>
                <td className="readonly-cell">${r.calcBalance}</td>
                <td><input type="number" value={r.contracts} onChange={e=>updateRow(r.id, 'contracts', e.target.value)}/></td>
                <td><input value={r.sl} onChange={e=>updateRow(r.id, 'sl', e.target.value)}/></td>
                <td><input value={r.tp} onChange={e=>updateRow(r.id, 'tp', e.target.value)}/></td>
                <td><input value={r.rr} onChange={e=>updateRow(r.id, 'rr', e.target.value)}/></td>
                <td><input value={r.exit} onChange={e=>updateRow(r.id, 'exit', e.target.value)}/></td>
                <td><input type="number" value={r.costs} onChange={e=>updateRow(r.id, 'costs', e.target.value)}/></td>
                <td>
                  <select value={r.reason} onChange={e=>updateRow(r.id, 'reason', e.target.value)}>
                    <option value="" disabled></option>
                    <option value="Hit TP">Hit Take Profit</option>
                    <option value="Hit SL">Hit Stop Loss</option>
                    <option value="Manual Exit">Manual Rules</option>
                    <option value="Trailed Out">Trailed Out</option>
                    <option value="Time Limits">Time Constraint</option>
                    <option value="Mistake/Emotional">Mistake / Emotional</option>
                  </select>
                </td>
                <td><input type="number" step="any" value={r.riskPct} onChange={e=>updateRow(r.id, 'riskPct', e.target.value)}/></td>
                <td>
                  <input 
                    type="number"
                    step="any"
                    className={parseFloat(r.pnl) >= 0 ? 'text-green' : 'text-red'} 
                    value={r.pnl} 
                    onChange={e=>updateRow(r.id, 'pnl', e.target.value)}
                    placeholder="0.00"
                  />
                </td>
                <td className="readonly-cell">{r.accountChange}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ padding: '16px', display: 'flex', gap: '12px' }}>
        <button className="btn-secondary" onClick={addRow} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
          <PlusCircle size={16}/> Add Row
        </button>
        <button className="btn-primary" onClick={exportToCSV} style={{display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto'}}>
          <Download size={16}/> Export Full CSV
        </button>
        <button className="btn-secondary" onClick={exportToTXT} style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
          <FileText size={16}/> Export Summary TXT
        </button>
      </div>
    </div>
  );
}
