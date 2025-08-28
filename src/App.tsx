// React import removed - using JSX Transform
import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import LeadMagnetSnapshot from './components/LeadMagnetSnapshot'
import SinglesPaymentGate from './components/SinglesPaymentGate'
import CouplesPaymentGate from './components/CouplesPaymentGate'
import ProtectedAssessment from './components/ProtectedAssessment'
import PaymentSuccess from './components/PaymentSuccess'
import { hasAccessToAssessment } from './utils/auth'

function HomePage() {
  const [showSinglesPayment, setShowSinglesPayment] = useState(false)
  const [showCouplesPayment, setShowCouplesPayment] = useState(false)

  const handleSinglesPaymentSuccess = () => {
    setShowSinglesPayment(false)
    // Redirect to payment success page
    window.location.href = '/payment-success'
  }

  const handleCouplesPaymentSuccess = () => {
    setShowCouplesPayment(false)
    // Redirect to payment success page
    window.location.href = '/payment-success'
  }

  const handlePaymentCancel = () => {
    setShowSinglesPayment(false)
    setShowCouplesPayment(false)
  }

  // Show payment gate if requested
  if (showSinglesPayment) {
    return (
      <SinglesPaymentGate
        onPaymentSuccess={handleSinglesPaymentSuccess}
        onCancel={handlePaymentCancel}
      />
    )
  }

  if (showCouplesPayment) {
    return (
      <CouplesPaymentGate
        onPaymentSuccess={handleCouplesPaymentSuccess}
        onCancel={handlePaymentCancel}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-fuchsia-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              Choose Your Dating DNA Assessment
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Unlock clarity in your love life with our scientifically-backed assessments. Start free, or go deeper with full insights for singles or couples.
            </p>
          </div>
          
          {/* 3-Column Pricing Table */}
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Column */}
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6 border-2 border-slate-100">
              <div className="text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Free 4-Question Snapshot</h3>
                <div className="text-3xl font-bold text-slate-900 mb-1">No Cost</div>
              </div>
              
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                  </div>
                  <span>Instant preview of your dating style</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                  </div>
                  <span>Just 4 quick questions — under 60 seconds</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                  </div>
                  <span>See your initial patterns of attraction and connection</span>
                </li>
              </ul>
              
              <Link 
                to="/snapshot" 
                className="block w-full py-4 px-6 bg-slate-600 text-white rounded-xl font-semibold hover:bg-slate-700 transition-colors text-center text-lg"
              >
                Start Free Snapshot
              </Link>
            </div>
            
            {/* Singles Column */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6 border-2 border-violet-200 relative transform lg:scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-violet-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Full Singles Assessment</h3>
                <div className="text-3xl font-bold text-violet-600 mb-1">$49</div>
                <div className="text-slate-500">One-Time</div>
              </div>
              
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-violet-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                  </div>
                  <span>32-question scientific assessment</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-violet-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                  </div>
                  <span>Personalized 4-letter Dating DNA type and descriptive profile</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-violet-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                  </div>
                  <span>Strengths, growth opportunities, and "quick win" strategies</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-violet-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                  </div>
                  <span>30-Day Action Plan with week-by-week steps</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-violet-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-violet-600 rounded-full"></div>
                  </div>
                  <span>Downloadable PDF of results</span>
                </li>
              </ul>
              
              <button 
                onClick={() => {
                  if (hasAccessToAssessment('singles')) {
                    window.location.href = '/assessment'
                  } else {
                    setShowSinglesPayment(true)
                  }
                }}
                className="block w-full py-4 px-6 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-700 transition-colors text-center text-lg"
              >
                {hasAccessToAssessment('singles') ? 'Start Singles Assessment' : 'Unlock Singles Assessment'}
              </button>
            </div>
            
            {/* Couples Column */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6 border-2 border-fuchsia-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-fuchsia-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-fuchsia-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Full Couples Assessment</h3>
                <div className="text-3xl font-bold text-fuchsia-600 mb-1">$79</div>
                <div className="text-slate-500">One-Time</div>
              </div>
              
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-fuchsia-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full"></div>
                  </div>
                  <span>Two complete individual assessments (Partner A + Partner B)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-fuchsia-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full"></div>
                  </div>
                  <span>Joint couple profile highlighting shared strengths and growth areas</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-fuchsia-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full"></div>
                  </div>
                  <span>Insights into communication style, intimacy patterns, and relationship dynamics</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-fuchsia-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full"></div>
                  </div>
                  <span>Joint quick wins and a 30-Day Couple Action Plan</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-fuchsia-100 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0">
                    <div className="w-2 h-2 bg-fuchsia-600 rounded-full"></div>
                  </div>
                  <span>Downloadable PDF reports for both partners</span>
                </li>
              </ul>
              
              <button 
                onClick={() => {
                  if (hasAccessToAssessment('couples')) {
                    window.location.href = '/assessment?type=couples'
                  } else {
                    setShowCouplesPayment(true)
                  }
                }}
                className="block w-full py-4 px-6 bg-fuchsia-600 text-white rounded-xl font-semibold hover:bg-fuchsia-700 transition-colors text-center text-lg"
              >
                {hasAccessToAssessment('couples') ? 'Start Couples Assessment' : 'Unlock Couples Assessment'}
              </button>
            </div>
          </div>
          
          {/* Bottom Section */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 max-w-4xl mx-auto">
            <h4 className="text-2xl font-bold text-slate-900 mb-4 text-center">What Makes Dating DNA Different</h4>
            <p className="text-lg text-slate-600 leading-relaxed text-center">
              Our assessments go beyond surface-level quizzes. They are grounded in proven psychological frameworks and structured to give you actionable insights. Whether you're single or in a relationship, you'll walk away with a clear roadmap — not just information, but steps you can actually take to build the love life you want.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Navigation() {
  const location = useLocation()
  
  if (location.pathname === '/') {
    return null
  }
  
  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">DNA</span>
            </div>
            <span className="font-semibold text-slate-900">Dating DNA</span>
          </Link>
          
          <div className="flex items-center space-x-4">
            <Link 
              to="/snapshot" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/snapshot' 
                  ? 'bg-violet-100 text-violet-700' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quick Snapshot
            </Link>
            <Link 
              to="/assessment" 
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === '/assessment' 
                  ? 'bg-fuchsia-100 text-fuchsia-700' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Full Assessment
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

function App() {
  return (
    <div className="App">
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/snapshot" element={<LeadMagnetSnapshot />} />
        <Route path="/assessment" element={<ProtectedAssessment />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
      </Routes>
    </div>
  )
}

export default App