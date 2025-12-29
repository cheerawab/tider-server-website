import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import JoinSteps from "@/components/JoinSteps";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen">
            <Hero />
            <div className="space-y-32 pb-32">
                <About />
                <Features />
                <Gallery />
                <JoinSteps />
            </div>
            <Footer />
        </main>
    );
}
