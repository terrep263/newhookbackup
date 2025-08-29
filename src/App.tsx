// React import removed - using JSX Transform
import { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import LeadMagnetSnapshot from './components/LeadMagnetSnapshot'
import SinglesPaymentGate from './components/SinglesPaymentGate'
import CouplesPaymentGate from './components/CouplesPaymentGate'
import ProtectedAssessment from './components/ProtectedAssessment'
import PaymentSuccess from './components/PaymentSuccess'
import Education from './components/Education'
import ArticleTemplate from './components/ArticleTemplate'
import Grace from './components/GraceAI/Grace'

function HomePage() {
  const [showSinglesPayment, setShowSinglesPayment] = useState(false)
  const [showCouplesPayment, setShowCouplesPayment] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  
  // Hero slider images
  const heroImages = [
    '/header1.jpg',
    '/header2.jpg',
    '/header3.jpg', 
    '/header4.jpg'
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Hero image slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroImages.length
      );
    }, 15000); // Change image every 15 seconds
    
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const smoothScroll = (targetId: string) => {
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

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
    <div className="min-h-screen bg-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-lg border-b border-black/5'
          : 'bg-white/95 backdrop-blur-lg border-b border-black/5'
      }`}>
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-4 sm:px-6 lg:px-8">
          <div className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            MY Dating DNA™
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => smoothScroll('solution')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => smoothScroll('pricing')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Pricing
            </button>
            <button
              onClick={() => smoothScroll('testimonials')}
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Success Stories
            </button>
            <Link
              to="/education"
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Education
            </Link>
            <Link
              to="/mydatingdna"
              className="text-gray-700 hover:text-indigo-600 font-medium transition-colors"
            >
              Chat with Grace
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative overflow-hidden">
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}
        </div>
        
        {/* Gradient Overlay (fallback if no image) - reduced opacity */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/40 via-pink-600/40 to-fuchsia-800/40" />
        
        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-300/20 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-300/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center text-white z-10">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Break the Cycle.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                Find Love That Lasts.
              </span>
            </h1>
            <p className="text-xl sm:text-2xl mb-6 text-purple-100 max-w-2xl mx-auto">
              Your MY Dating DNA™ reveals the hidden patterns sabotaging your love life — and gives you the plan to finally choose differently.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button 
                onClick={() => window.location.href = '/assessment'} 
                className="bg-white text-indigo-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg" 
              >
                Start Singles — $49
              </button>
              <button 
                onClick={() => window.location.href = '/assessment?type=couples'} 
                className="bg-white/20 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/30 transition-all transform hover:scale-105" 
              >
                Start Couples — $79
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                The four strands that drive compatibility
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                MY Dating DNA™ makes your patterns visible, understandable, and changeable through four core compatibility dimensions that predict relationship success.
              </p>
              
              <button 
                onClick={() => window.location.href = '/assessment'} 
                className="bg-indigo-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg" 
              >
                Get Your MY Dating DNA™
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  title: 'Social Energy',
                  description: 'Who energizes you vs. drains you — core to day-to-day compatibility.'
                },
                {
                  title: 'Attraction Style',
                  description: 'What reliably pulls you in — including patterns that masquerade as "chemistry."'
                },
                {
                  title: 'Decision Filter',
                  description: 'How you choose (or avoid choosing) a partner — and where it backfires.'
                },
                {
                  title: 'Relationship Pace',
                  description: 'How fast or slow you move — timing that makes or breaks connection.'
                }
              ].map((strand, index) => (
                <div key={index} className="p-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl text-center">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {strand.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {strand.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Why you keep ending up here
          </h2>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            The same unconscious patterns keep pulling you into relationships that drain you. Here's how we break the cycle.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                title: 'The "Different" Person Trap',
                description: 'Meet someone "different" that feels exciting at first, but the same unconscious attraction patterns pull you in again.'
              },
              {
                title: 'Chemistry Over Compatibility',
                description: 'Ignore red flags because chemistry masquerades as compatibility, so warning signs get overlooked.'
              },
              {
                title: 'The Emotional Drain',
                description: 'Invest months or years while the relationship drains you emotionally and feels hard to leave.'
              },
              {
                title: 'Break the cycle with MY Dating DNA™',
                description: 'Break the cycle with MY Dating DNA™ by making your patterns visible, understandable, and changeable.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
          
      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-800 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            What you gain with MY Dating DNA™
          </h2>
          <p className="text-xl text-center text-purple-100 mb-16">
            $49 vs. another year of heartbreak
          </p>
          
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg border border-white/20 hover:-translate-y-2 transition-all">
              <h3 className="text-2xl font-bold mb-4">Singles Assessment</h3>
              <div className="text-4xl font-bold mb-4">$49</div>
              <p className="text-purple-100 mb-6 leading-relaxed">
                32-question, research-informed assessment. Your personal compatibility blueprint across four strands. Action steps to spot red flags early and choose better.
              </p>
              <button 
                onClick={() => window.location.href = '/assessment'}
                className="block w-full bg-white text-indigo-600 text-center py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Singles Assessment
              </button>
            </div>
            
            <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg border border-white/20 hover:-translate-y-2 transition-all">
              <h3 className="text-2xl font-bold mb-4">Couples Assessment</h3>
              <div className="text-4xl font-bold mb-4">$79</div>
              <p className="text-purple-100 mb-6 leading-relaxed">
                Each partner completes the same 32-question assessment. Shared view of alignment and clear guidance on strengths, friction points, and pacing.
              </p>
              <button 
                onClick={() => window.location.href = '/assessment?type=couples'}
                className="block w-full bg-white text-indigo-600 text-center py-3 px-6 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Couples Assessment
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 sm:p-12 rounded-2xl shadow-xl text-center">
            <p className="text-lg sm:text-xl text-gray-700 italic mb-6 leading-relaxed">
              "I went from serial dating disasters to meeting my partner in 3 months. I thought I was just unlucky in love. Turns out, I had a 'Rescuer' pattern — always attracted to people who needed fixing. My Dating DNA results were uncomfortably accurate. Within weeks of following my custom plan, I started noticing completely different types of people. We're engaged."
            </p>
            <p className="text-lg font-semibold text-indigo-600">
              — Sarah M., 32
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-black/5 py-4 z-50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 px-4 sm:px-6 lg:px-8">
          <div className="font-semibold text-gray-900">
            Break the cycle with MY Dating DNA™ today.
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => window.location.href = '/assessment'}
              className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold text-sm hover:bg-indigo-700 transition-colors"
            >
              Start Singles — $49
            </button>
            <button 
              onClick={() => window.location.href = '/assessment?type=couples'}
              className="bg-white border-2 border-indigo-600 text-indigo-600 px-6 py-2 rounded-full font-semibold text-sm hover:bg-indigo-50 transition-colors"
            >
              Start Couples — $79
            </button>
          </div>
        </div>
      </div>

      {/* Bottom padding to account for sticky footer */}
      <div className="h-24"></div>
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
        <Route path="/education" element={<Education />} />
        <Route path="/education/:articleId" element={<ArticleTemplate />} />
        <Route path="/mydatingdna" element={<Grace />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
      </Routes>
    </div>
  )
}

export default App