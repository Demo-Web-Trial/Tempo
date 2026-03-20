import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  { q: "How long have you been trading?", a: "4+ years" },
  { q: "How long did it take you to become profitable?", a: "1 year" },
  { q: "What model do you trade?", a: "I trade an ICT concept called IFVGs (inverted fair value gaps)" },
  { q: "What timeframe do you trade on?", a: "Mainly the 1 minute. But if the 1m is sloppy I will go to 30s, 2m, 3m, and even 5m sometimes" },
  { q: "How much do you risk per trade?", a: "I risk $200-300 per trade on a 50k apex account and $500-700 on my 150k Topstep" },
  { q: "What markets do you trade?", a: "ES/NQ futures" },
  { q: "How often do you trade?", a: "I live trade every single morning at 9:30am est with my premium group! You can trade along side me and ask questions in realtime" },
  { q: "What is a prop firm and how does it work?", a: "A proprietary trading firm, or prop firm, is a company that invests its own capital in the financial markets. Traders will take on a evaluation phase where they must prove their profitability by making a certain profit target without hitting the drawdown limit. Once the trader is employed by the prop firm, they will trade with the company's funds and receive a share of the profits they generate." },
  { q: "What prop firms do you use?", a: "Apex Trader Funding! Use code Tempo for best discount I also use Topstep/MFFU/Bulenox" },
  { q: "What do you use to chart?", a: "Trading view" },
  { q: "What futures broker do you broker?", a: "Quantower" }
];

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section className="faq-section" style={{ padding: '80px 20px', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
      <h2 className="golden-text" style={{marginBottom: '40px', fontFamily: 'var(--font-serif)', fontSize: '36px', borderBottom: '1px solid rgba(29, 78, 216, 0.2)', paddingBottom: '16px', textAlign: 'center'}}>FAQ</h2>
      <div className="faq-list glow-box hover-float" style={{ padding: '32px' }}>
        {faqs.map((f, i) => (
          <div key={i} className="faq-item" style={{borderBottom: i === faqs.length - 1 ? 'none' : '1px solid var(--border-color)', padding: '24px 0', cursor: 'pointer', transition: 'var(--transition)'}} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
            <div className="faq-q" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-serif)', fontSize: '20px', color: openFaq === i ? 'var(--golden-main)' : 'var(--text-main)', letterSpacing: '0.5px'}}>
              {f.q}
              {openFaq === i ? <ChevronUp size={20} color="var(--golden-main)"/> : <ChevronDown size={20} color="var(--text-muted)"/>}
            </div>
            {openFaq === i && (
              <div className="faq-a fade-in" style={{marginTop: '16px', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '16px'}}>
                {f.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
