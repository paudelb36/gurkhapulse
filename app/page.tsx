import { Wrench, Phone, Mail, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="h-screen w-full bg-slate-900 text-white flex flex-col items-center relative overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Background decoration - Enhanced */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vh] h-[50vh] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-[40%] left-[40%] w-[40vh] h-[40vh] bg-pink-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay"></div>
      </div>

     

      {/* Main Content Area - Vertically Centered */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-3xl px-6 z-10 text-center mt-[-4vh]">
        
        {/* Hero Icon */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative bg-slate-800/50 backdrop-blur-sm p-5 rounded-full ring-1 ring-white/10 shadow-xl">
            <Wrench className="w-12 h-12 text-blue-500 animate-wiggle" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-blue-200">
          Under Maintenance
        </h1>
        
        <p className="text-lg text-slate-400 max-w-lg mx-auto leading-relaxed mb-8">
          We&apos;re currently upgrading our systems to serve you better. 
          We&apos;ll be back online shortly with an improved experience.
        </p>

        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/5 border border-blue-500/20 text-blue-400 text-sm font-medium backdrop-blur-sm">
          <Clock className="w-4 h-4 animate-pulse" />
          <span>Estimated return: Coming Soon</span>
        </div>
      </main>

      {/* Footer / Contact Section - Sleek Bottom Bar */}
      <footer className="w-full z-10 pb-6 md:pb-8 px-6 flex flex-col items-center gap-6">
        
        {/* Contact Pills Row */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <a 
            href="tel:+9779810185998" 
            className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-300"
          >
            <div className="p-1.5 bg-green-500/20 rounded-full group-hover:bg-green-500/30 transition-colors">
              <Phone className="w-3.5 h-3.5 text-green-400" />
            </div>
            <span className="text-sm text-slate-300 group-hover:text-white font-medium">+977-9810185998</span>
          </a>

          <a 
            href="mailto:info@gurkhapulse.com" 
            className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-300"
          >
            <div className="p-1.5 bg-blue-500/20 rounded-full group-hover:bg-blue-500/30 transition-colors">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <span className="text-sm text-slate-300 group-hover:text-white font-medium">info@gurkhapulse.com</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-slate-600 text-xs tracking-wide">
          &copy; {new Date().getFullYear()} Gurkha Pulse. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
