import Navbar from '../components/Navbar';
import ProofSection from '../components/ProofSection';
import VideoIntro from '../components/VideoIntro';
import Footer from '../components/Footer';

export default function ResultsPage() {
  return (
    <div className="page-transition min-h-screen pt-32 pb-16" style={{ position: 'relative', zIndex: 10 }}>
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <ProofSection />
        <VideoIntro />
      </div>
      <Footer />
    </div>
  );
}
