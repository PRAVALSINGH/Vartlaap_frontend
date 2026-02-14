export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-slate-900">
          Conversation made <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">simple.</span><br />
          Connection made real.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience seamless, end-to-end encrypted messaging with Vaartlaap. Stay close to the people who matter most, wherever you are.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-100">Start Chatting Now</button>
        </div>
        
        {/* Mockup Interface */}
        <div className="mt-16 relative mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center space-x-2">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
              <div className="text-xs text-slate-400 mx-auto font-medium">Vaartlaap Web - Secure Session</div>
            </div>
            <div className="h-64 md:h-96 flex">
              <div className="w-1/3 border-r border-slate-100 p-4 space-y-4 hidden sm:block bg-white">
                <div className="h-8 bg-slate-100 rounded w-3/4"></div>
                <div className="space-y-2">
                  <div className="h-12 bg-indigo-50 rounded-lg"></div>
                  <div className="h-12 bg-slate-50 rounded-lg"></div>
                  <div className="h-12 bg-slate-50 rounded-lg"></div>
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-end space-y-4 bg-white">
                <div className="bg-slate-100 p-3 rounded-2xl rounded-bl-none w-2/3 text-sm text-left">Hey! How is the project going?</div>
                <div className="bg-indigo-600 text-white p-3 rounded-2xl rounded-br-none w-2/3 ml-auto text-right text-sm shadow-md">It's going great! Vaartlaap is super fast and secure.</div>
                <div className="mt-4 border-t pt-4 flex">
                  <div className="flex-1 bg-slate-50 rounded-full px-4 py-2 text-slate-400 text-sm text-left">Type a message...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}