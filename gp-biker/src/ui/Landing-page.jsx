
import Navbar from './Navbar';
import Footer from './Footer';
import Hero from './Hero';

export default function Home() {
    return (
        <div className="home-layout">
            <Navbar />
            <Hero />
            <Footer />
        </div>
    );
}