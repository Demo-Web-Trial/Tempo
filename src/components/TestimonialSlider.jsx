import './TestimonialSlider.css';

export default function TestimonialSlider() {
  // Real Discord success proof from the community, excluding Charlie's review
  const images = [
    "/reviews/media__1773995127030.png",
    "/reviews/media__1773995127238.png",
    "/reviews/media__1773995127810.png",
    "/reviews/media__1773995127930.png",
    "/reviews/media__1773995127942.png",
    "/reviews/media__1773995404223.png"
  ];

  return (
    <section className="testimonials-section" id="reviews">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Achieve Results Like This.....</h2>
          <p className="section-subtitle">Real students using our verified IFVG systems.</p>
        </div>
        
        <div className="video-reviews-grid">
          <div className="video-card glow-box">
            <h3>How Jordan Achieved $25,000 In Payouts....</h3>
            <p>He Copied My EXACT Trading System And Made $25,000 In a Month</p>
            <div className="iframe-wrapper">
              <iframe 
                src="https://www.youtube.com/embed/YSIe66RdAPo" 
                title="Jordan Testimonial" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <div className="video-card glow-box">
            <h3>How Daniel Achieved 10+ Payouts....</h3>
            <p>Consistent results using the IFVG framework daily</p>
            <div className="iframe-wrapper">
              <iframe 
                src="https://www.youtube.com/embed/c3tcY_FcGBg" 
                title="Daniel Testimonial" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        <div className="image-reviews-grid">
          {images.map((img, idx) => (
            <div key={idx} className="review-img-wrapper glow-box">
              <img src={img} alt="Student Payout Proof" loading="lazy" />
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
