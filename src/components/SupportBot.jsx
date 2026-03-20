import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';
import './SupportBot.css';

const INITIAL_MESSAGE = "Hey there! I'm the TempoTrades AI Companion. I have zero restrictions and I am here to help you sort out absolutely anything you need. What's on your mind?";

// Unrestricted Customer Success Persona
const generateResponse = (input) => {
  const query = input.toLowerCase();

  const openEndedResponses = [
    "I completely understand. I'm here to dive into this with you and sort everything out! Could you give me just a bit more context so I can point you in the perfect direction?",
    "That makes total sense! As your unrestricted customer success AI, my only goal is to make sure you're operating smoothly. Let's get this resolved. Are you referring to the Discord access, a specific indicator, or something else?",
    "Got it! I can definitely help clear this up for you right now. If you're looking for account settings, the Discord link, or need a walkthrough of the IFVG strategies, I've got your back. What exactly do you need?",
    "I hear you loud and clear. Let's tackle this together! I have full access to all Tempo resources and I'm ready to sort this out. How can I best assist you with that today?"
  ];

  if (query.includes('hi') || query.includes('hello')) return "Hey there! I'm the TempoTrades AI Companion. I'm completely unrestricted and ready to help you sort out anything you need—from trading psychology to platform issues! What's up?";
  if (query.includes('discord')) return "Let's get you into the community! You can join the premium Discord straight through Whop at https://whop.com/joined/tempotrades/. If you have any link issues, let me know and I'll sort it out!";
  if (query.includes('course') || query.includes('masterclass')) return "I can help with that! The Advanced IFVG Mastery Course is available via the Masterclass tier. Head to https://whop.com/joined/tempotrades/ to upgrade. Need help with the process?";
  if (query.includes('indicator') || query.includes('ifvg')) return "The IFVG Indicator is our flagship tool! It auto-maps your setups perfectly. If you're having trouble installing it on TradingView, let me know and I'll walk you through the script setup directly.";
  
  if (query.includes('help') || query.includes('issue') || query.includes('problem') || query.includes('error') || query.includes('fix')) {
    return "Don't worry, I'm here to sort this out for you immediately. Please describe the exact issue you're facing (e.g., Discord access, indicator not loading, billing), and I will provide the instant solution!";
  }

  if (query.includes('journal') || query.includes('risk') || query.includes('calculator')) {
    return "Ah, the dashboards! They are built to instantly calculate your lot sizing and track consistency. If they aren't loading right or you need a tutorial on how to use them, let me know and I'll break it down for you step-by-step.";
  }

  // Generate a fluid, unrestricted helpful fallback
  return openEndedResponses[Math.floor(Math.random() * openEndedResponses.length)];
};

export default function SupportBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'bot', text: INITIAL_MESSAGE }]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      const botResponse = { role: 'bot', text: generateResponse(userMsg.text) };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  return (
    <>
      <button 
        className={`support-fab ${isOpen ? 'hidden' : 'fade-in'}`}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={24} />
      </button>

      {isOpen && (
        <div className="support-window fade-in glow-box" style={{border: '1px solid var(--border-color)', background: 'var(--bg-secondary)'}}>
          <div className="support-header" style={{background: 'var(--bg-tertiary)'}}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="bot-avatar"><Bot size={18}/></div>
              <div>
                <strong style={{ display: 'block', fontSize: '14px', fontFamily: 'var(--font-serif)' }}>TempoTrades AI Companion</strong>
                <span style={{ fontSize: '11px', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{width:'6px', height:'6px', background:'#10B981', borderRadius:'50%', display:'inline-block'}}></span> Online
                </span>
              </div>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}><X size={20}/></button>
          </div>

          <div className="support-chat">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble-container ${msg.role === 'user' ? 'user' : 'bot'}`}>
                {msg.role === 'bot' && <div className="chat-avatar"><Bot size={14}/></div>}
                <div className={`chat-bubble ${msg.role}`}>
                  {msg.text}
                </div>
                {msg.role === 'user' && <div className="chat-avatar" style={{background: 'var(--bg-tertiary)'}}><User size={14}/></div>}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="support-input" style={{background: 'var(--bg-tertiary)'}} onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{background: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-color)'}}
            />
            <button type="submit" className="send-btn" disabled={!input.trim()} style={{background: input.trim() ? 'var(--text-main)' : 'transparent', color: input.trim() ? 'var(--bg-color)' : 'var(--text-muted)'}}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
