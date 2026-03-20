import { useState } from 'react';
import { Copy, CheckCircle2 } from 'lucide-react';
import './TrustedPartners.css';

export default function TrustedPartners() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const partners = [
    {
      name: "Apex Trader Funding",
      desc: "20 account copies = insane scale ability",
      logoImg: "/firms/apex.png",
      theme: "apex",
      link: "https://apextraderfunding.com/"
    },
    {
      name: "Topstep",
      desc: "Industry leader in futures prop evaluation",
      logoImg: "/firms/topstep.png",
      theme: "topstep",
      link: "https://topstep.com/"
    },
    {
      name: "MyFundedFutures",
      desc: "Performance focused evaluation capital",
      logoImg: "/firms/mff.png",
      theme: "mff",
      link: "https://myfundedfutures.com/"
    },
    {
      name: "Bulenox",
      desc: "Reliable and fast funding options",
      logoImg: "/firms/bulenox.png",
      theme: "bulenox",
      link: "https://bulenox.com/"
    },
    {
      name: "TakeProfit Trader",
      desc: "Capital access for disciplined funded traders",
      logoImg: "/firms/takeprofit.png",
      theme: "takeprofit",
      link: "https://takeprofittrader.com/"
    },
    {
      name: "Tradeify",
      desc: "Straight to funded → skip the evaluation phase",
      logoImg: "/firms/tradeify.png",
      theme: "tradeify",
      link: "https://tradeify.co/"
    }
  ];

  const handleCopy = (e, index) => {
    e.preventDefault();
    navigator.clipboard.writeText('TEMPO');
    setCopiedIndex(index);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  return (
    <section className="partners-section" id="prop-firms">
      <div className="container">
        <h2 className="section-title text-center" style={{marginBottom: '40px'}}>Trusted firms I use and recommend</h2>
        
        <div className="firm-grid">
          {partners.map((partner, index) => (
            <a 
              key={index}
              href={partner.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`firm-card firm-${partner.theme}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="firm-animated-bg"></div>
              <div className="firm-content">
                <div className="firm-logo-box">
                  <img 
                    src={partner.logoImg} 
                    alt={partner.name}
                    className="firm-logo-img"
                  />
                </div>
                <h3 className="firm-name">{partner.name}</h3>
                <p className="firm-desc">{partner.desc}</p>
                
                <div className="firm-bottom">
                  <span className="use-code-text">Use Code</span>
                  <button 
                    className="copy-btn" 
                    onClick={(e) => handleCopy(e, index)}
                  >
                    <span>TEMPO</span> 
                    {copiedIndex === index ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                  </button>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
