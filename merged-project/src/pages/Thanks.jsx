function Thanks() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-12 shadow-2xl border-2 border-emerald-400/30">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold text-white mb-6 font-serif">Thank You!</h1>
          <p className="text-2xl text-white/80 mb-8 leading-relaxed">Your assessment has been purchased successfully.</p>
          <p className="text-lg text-white/70 mb-10">You'll receive your personalized Dating DNA report shortly. Check your email for next steps.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="/"
              className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all transform hover:scale-105 shadow-xl"
            >
              Return Home
            </a>
            <a
              href="/education"
              className="backdrop-blur-sm bg-white/10 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all shadow-xl"
            >
              Explore Resources
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Thanks;
