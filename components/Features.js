import { Bolt, ShieldCheck, Video, Lock, CheckCircle } from 'lucide-react';

export function Features() {
  const items = [
    { title: "Instant Sync", desc: "Switch between devices seamlessly. Your conversations are always up to date.", icon: <Bolt />, color: "bg-indigo-100 text-indigo-600", hover: "hover:bg-indigo-600" },
    { title: "Privacy First", desc: "End-to-end encryption ensures only you can read your messages.", icon: <ShieldCheck />, color: "bg-purple-100 text-purple-600", hover: "hover:bg-purple-600" },
    { title: "HD Media", desc: "Crystal clear voice and video calls with high-resolution sharing.", icon: <Video />, color: "bg-pink-100 text-pink-600", hover: "hover:bg-pink-600" },
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Everything you need in a chat app</h2>
          <p className="text-slate-600">Built for speed, privacy, and team collaboration.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-slate-100 transition-all duration-300 hover:-translate-y-2 group">
              <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section id="security" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm">Security at Core</span>
          <h2 className="text-4xl font-bold mt-4 mb-6">Your Privacy is Our Priority</h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed italic">At Vaartlaap, we believe privacy isn't an option—it's a fundamental right.</p>
          <ul className="space-y-4">
            {["End-to-End Encryption", "No Data Logging", "Two-Factor Authentication"].map((text, i) => (
              <li key={i} className="flex items-start space-x-3">
                <CheckCircle className="text-indigo-500 mt-1" size={18} />
                <span><strong>{text}:</strong> High-level protection for your data.</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 backdrop-blur-sm">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
              <Lock size={24} />
            </div>
            <div>
              <h4 className="font-bold">AES-256 Bit Encryption</h4>
              <p className="text-xs text-slate-500">Military-grade protection</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-2 bg-slate-700 rounded-full w-full"></div>
            <div className="h-2 bg-indigo-500 rounded-full w-1/2"></div>
          </div>
        </div>
      </div>
    </section>
  );
}