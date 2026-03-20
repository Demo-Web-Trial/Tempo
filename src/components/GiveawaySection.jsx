import { useState, useEffect } from 'react';
import { Gift, UserPlus, Trophy } from 'lucide-react';
import './GiveawaySection.css';

export default function GiveawaySection() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [discord, setDiscord] = useState('');
  const [hasEntered, setHasEntered] = useState(false);
  const [participants, setParticipants] = useState(542);
  const [timeLeft, setTimeLeft] = useState(3600 * 24); // 24 hours in seconds
  const [result, setResult] = useState(null); // 'win', 'loss'

  useEffect(() => {
    let timer;
    if (isActive && timeLeft > 0 && !result) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !result && hasEntered) {
      // Auto-simulate result when timer hits 0 if entered
      simulateResult();
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, result, hasEntered]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  };

  const handleEnter = (e) => {
    e.preventDefault();
    if (!name || !discord) return;
    setHasEntered(true);
    setParticipants(prev => prev + 1);
  };

  const handleCancel = () => {
    setHasEntered(false);
    setParticipants(prev => prev - 1);
    setName('');
    setDiscord('');
  };

  const simulateResult = () => {
    // Randomize result for demo: 10% chance to win
    const won = Math.random() > 0.9;
    setResult(won ? 'win' : 'loss');
  };

  const resetGiveaway = () => {
    setResult(null);
    setHasEntered(false);
    setTimeLeft(3600 * 24);
    setParticipants(542);
  };

  return (
    <section className="giveaway-section">
      <div className="container" style={{display: 'flex', justifyContent: 'center'}}>
        <div className="giveaway-box glow-box">
          <div className="gw-header">
            <Gift size={28} className="text-glow" />
            <h3>Monthly Community Giveaway</h3>
            <span className="gw-badge">Active</span>
          </div>
          
          <p className="gw-desc">
            We randomly reward our active community members. Enter below for a chance to win a 50k Prop Firm evaluation!
          </p>

          <div className="gw-stats">
            <div className="stat-item">
              <span className="stat-label">Participants</span>
              <span className="stat-value">{participants}</span>
            </div>
            {isActive && !result && (
              <div className="stat-item">
                <span className="stat-label">Ends In</span>
                <span className="stat-value timer-text">{formatTime(timeLeft)}</span>
              </div>
            )}
          </div>

          {!hasEntered && !result ? (
            isActive ? (
              !isOpen ? (
                <button className="btn-secondary golden-btn flex-center" onClick={() => setIsOpen(true)}>
                  Enter Current Giveaway <UserPlus size={16} style={{marginLeft: '8px'}}/>
                </button>
              ) : (
                <form onSubmit={handleEnter} className="gw-form fade-in">
                  <input 
                    type="text" 
                    placeholder="Your Full Name" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                  />
                  <input 
                    type="text" 
                    placeholder="Discord Username" 
                    value={discord}
                    onChange={(e) => setDiscord(e.target.value)}
                    required 
                  />
                  <button type="submit" className="btn-primary golden-btn" style={{width: '100%', marginTop: '8px'}}>
                    Confirm Entry
                  </button>
                  <button type="button" className="btn-cancel-simple" onClick={() => setIsOpen(false)}>Cancel</button>
                </form>
              )
            ) : (
              <div className="gw-inactive fade-in">
                <p>No active giveaway at the moment. Check back soon!</p>
              </div>
            )
          ) : result ? (
             <div className={`gw-result fade-in ${result}`}>
              {result === 'win' ? (
                <>
                  <Trophy size={48} className="trophy-icon" />
                  <h4>Congratulations!</h4>
                  <p>Yaaay! You won the 50k Prop Firm evaluation! Check your Discord for instructions.</p>
                </>
              ) : (
                <>
                  <Gift size={48} style={{opacity: 0.5}} />
                  <h4>Better luck next time!</h4>
                  <p>You didn't win this round, but stay tuned for the next community giveaway!</p>
                </>
              )}
              <button onClick={resetGiveaway} className="btn-secondary" style={{marginTop: '24px'}}>Close</button>
            </div>
          ) : (
            <div className="gw-success fade-in">
              <CheckCircle />
              <h4>yaaayy u r in!</h4>
              <p>Good luck, {name.split(' ')[0]}!</p>
              <p style={{fontSize: '12px', color: '#999', marginTop: '8px'}}>We will notify you via Discord if you win.</p>
              
              <button 
                onClick={handleCancel} 
                className="btn-cancel-entry"
              >
                Cancel My Entry
              </button>

              {/* Admin Simulation Tool */}
              <div className="admin-sim">
                <button onClick={simulateResult} className="btn-admin-small">Simulate Draw Now (Admin)</button>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </section>
  );
}

function CheckCircle() {
  return <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
}
