import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import { Features, Security } from '@/components/Features';



//import Security from '@/components/Security'

export default function LandingPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Security />
      
      {/* About aur Footer yahan add kar sakte hain bilkul same logic se */}
    </main>
  );
}



/*

App -- 3000/chat

*/