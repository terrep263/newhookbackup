import { Link, useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/ui';
import { DNAContainer, DNASection, DNASectionTitle, DNAHeroTitle, DNAHeroSubtitle, DNACard, DNACardTitle, DNACardText, DNAButton, DNAGrid, DNAButtonGroup } from '../components/DatingDNAComponents';

function Subscribe() {
  const navigate = useNavigate();
  
  const handleSubscribe = () => {
    // Navigate to Grace AI page within Dating DNA app
    navigate('/grace');
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen dna-background">
      <DNAContainer>
        {/* Hero Section */}
        <DNASection>
          <div className="text-center mb-20">
            <DNAHeroTitle>
              Stop repeating painful patterns. Get calm, clear relationship guidance—24/7.
            </DNAHeroTitle>
            <DNAHeroSubtitle className="max-w-4xl mx-auto mb-12">
              Join Grace, the AI relationship coach that turns confusion into clarity. $19.99/month. Private. Practical. Judgment‑free.
            </DNAHeroSubtitle>
          
            {/* Trust Strip */}
            <DNACard className="p-6 mb-12">
              <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-dna-gray-300">
                <span>Private coaching</span>
                <span>•</span>
                <span>Cancel anytime</span>
                <span>•</span>
                <span>Secure checkout</span>
                <span>•</span>
                <span>Quick Exit (Ctrl/Cmd + Esc)</span>
                <span>•</span>
                <span>Coaching, not therapy</span>
              </div>
            </DNACard>

            {/* Primary CTA */}
            <DNAButton onClick={handleSubscribe} variant="primary" size="large">
              Start Coaching with Grace — $19.99/month
            </DNAButton>
            
            <div className="text-center mb-8">
              <DNAButton
                onClick={() => scrollToSection('how-it-works')}
                variant="ghost"
                className="text-dna-blue-400 hover:text-dna-blue-300"
              >
                See how it works ↓
              </DNAButton>
            </div>
          </div>
        </DNASection>

        {/* Core Promise */}
        <div className="backdrop-blur-sm bg-white/10 border-2 border-white/20 rounded-3xl p-10 mb-20 text-center shadow-2xl">
          <h2 className="text-4xl font-bold text-white mb-6 font-serif">
            You bring the real story. Grace brings the plan.
          </h2>
          <p className="text-xl text-white/80">
            What to notice, what to say, and what to try next—today.
          </p>
        </div>

        {/* Who This Is For */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-serif">Who This Is For</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="backdrop-blur-sm bg-white/10 border-2 border-emerald-400/30 rounded-2xl p-8 shadow-2xl">
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-4 mt-1 text-lg">•</span>
                  Singles who want to stop choosing the same mismatches.
                </li>
                <li className="flex items-start">
                  <span className="text-emerald-400 mr-4 mt-1 text-lg">•</span>
                  People tired of hot‑cold dynamics, breadcrumbing, and mixed signals.
                </li>
              </ul>
            </div>
            <div className="backdrop-blur-sm bg-white/10 border-2 border-teal-400/30 rounded-2xl p-8 shadow-2xl">
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start">
                  <span className="text-teal-400 mr-4 mt-1 text-lg">•</span>
                  Anyone who wants to set boundaries without drama.
                </li>
                <li className="flex items-start">
                  <span className="text-teal-400 mr-4 mt-1 text-lg">•</span>
                  Couples who want calmer conversations and faster repair.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* The Pain */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-serif">The Pain (Say It Out Loud)</h2>
          <div className="backdrop-blur-sm bg-white/10 border-2 border-rose-400/30 rounded-2xl p-8 shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6">
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start">
                  <span className="text-rose-400 mr-3 mt-1">"</span>
                  Why do I keep picking the same person in a different body?
                </li>
                <li className="flex items-start">
                  <span className="text-rose-400 mr-3 mt-1">"</span>
                  I overthink every text and then say nothing.
                </li>
                <li className="flex items-start">
                  <span className="text-rose-400 mr-3 mt-1">"</span>
                  I don't know if this is a boundary issue or we're just incompatible.
                </li>
              </ul>
              <ul className="space-y-4 text-white/90">
                <li className="flex items-start">
                  <span className="text-rose-400 mr-3 mt-1">"</span>
                  We have the same argument every week and nothing changes.
                </li>
                <li className="flex items-start">
                  <span className="text-rose-400 mr-3 mt-1">"</span>
                  I want to slow the pace without losing the connection.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* What Grace Does */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">What Grace Does (In Plain Language)</DNASectionTitle>
          <DNAGrid cols={2}>
            <DNACard className="p-8">
              <ul className="space-y-4 text-dna-gray-200">
                <li className="flex items-start">
                  <span className="text-dna-blue-400 mr-4 mt-1 text-lg">•</span>
                  Reflects your situation clearly—without shaming you for it.
                </li>
                <li className="flex items-start">
                  <span className="text-dna-blue-400 mr-4 mt-1 text-lg">•</span>
                  Gives 1–2 laser‑focused questions to unlock your own clarity.
                </li>
                <li className="flex items-start">
                  <span className="text-dna-blue-400 mr-4 mt-1 text-lg">•</span>
                  Provides scripts for tough moments (ask, boundary, reset, repair, gracious exit).
                </li>
              </ul>
            </DNACard>
            <DNACard className="p-8">
              <ul className="space-y-4 text-dna-gray-200">
                <li className="flex items-start">
                  <span className="text-dna-purple-400 mr-4 mt-1 text-lg">•</span>
                  Offers a short plan you can try this week and refine next time.
                </li>
                <li className="flex items-start">
                  <span className="text-dna-purple-400 mr-4 mt-1 text-lg">•</span>
                  Personalizes guidance if you've taken the My Dating DNA assessment—without stereotyping.
                </li>
              </ul>
            </DNACard>
          </DNAGrid>
        </DNASection>

        {/* How It Works */}
        <DNASection id="how-it-works">
          <DNASectionTitle className="text-center mb-12">How It Works</DNASectionTitle>
          <DNAGrid cols={4}>
            {[
              {
                step: "1",
                title: "Share what's going on",
                description: "In your words. No perfect phrasing required."
              },
              {
                step: "2",
                title: "Grace mirrors the core issue",
                description: "And asks a concise clarifying question."
              },
              {
                step: "3",
                title: "You get a practical mini‑plan",
                description: "What to notice, what to say, and what to try."
              },
              {
                step: "4",
                title: "Come back with results",
                description: "Grace refines and strengthens the plan."
              }
            ].map((item, index) => (
              <DNACard key={index} className="p-6 text-center">
                <div className="w-12 h-12 dna-gradient text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <DNACardTitle className="mb-2">{item.title}</DNACardTitle>
                <DNACardText>{item.description}</DNACardText>
              </DNACard>
            ))}
          </DNAGrid>
        </DNASection>

        {/* What You Get */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">
            What You Get As A Member ($19.99/month)
          </DNASectionTitle>
          <DNACard className="p-8">
            <DNAGrid cols={2}>
              <div>
                <ul className="space-y-4 text-dna-gray-200">
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    On‑demand coaching sessions—anytime, day or night.
                  </li>
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Conversation scripts you can copy and tailor in seconds.
                  </li>
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Boundary builder and repair templates for recurring conflicts.
                  </li>
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Weekly "pattern checks" to keep you honest and progressing.
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-4 text-dna-gray-200">
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Optional personalization using your Dating DNA scores.
                  </li>
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Privacy by design: chats processed in real time.
                  </li>
                  <li className="flex items-start">
                    <span className="text-dna-green-400 mr-4 mt-1 text-lg">✓</span>
                    Recent history lives only in your browser tab.
                  </li>
                </ul>
              </div>
            </DNAGrid>
          </DNACard>
        </DNASection>

        {/* Outcomes */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">What Changes</DNASectionTitle>
          <DNAGrid cols={2}>
            <DNACard className="p-8">
              <DNACardTitle className="text-2xl font-bold text-dna-green-400 mb-6">Week 1 Outcomes</DNACardTitle>
              <ul className="space-y-3 text-dna-gray-200">
                <li>• You'll know the real problem behind the frustration (pattern vs. person).</li>
                <li>• You'll have one boundary script and one clarifying ask ready to use.</li>
                <li>• You'll stop spiraling in text threads—use a simple decision filter instead.</li>
              </ul>
            </DNACard>
            <DNACard className="p-8">
              <DNACardTitle className="text-2xl font-bold text-dna-purple-400 mb-6">30‑Day Outcomes</DNACardTitle>
              <ul className="space-y-3 text-dna-gray-200">
                <li>• Clearer yes/no decisions aligned with your values.</li>
                <li>• Fewer circular arguments; faster repair when missteps happen.</li>
                <li>• A track record of small wins that add up to big confidence.</li>
              </ul>
            </DNACard>
          </DNAGrid>
        </DNASection>

        {/* Real Stories */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">Real Stories</DNASectionTitle>
          <DNACard className="p-8">
            <DNAGrid cols={3}>
              {[
                {
                  quote: "I finally told him the pace I needed. He respected it—and the anxiety dropped.",
                  author: "K."
                },
                {
                  quote: "We used the repair script after a blow‑up. It kept us from going nuclear.",
                  author: "J."
                },
                {
                  quote: "I stopped 'managing' his feelings and started honoring my boundary.",
                  author: "S."
                }
              ].map((story, index) => (
                <div key={index} className="text-center">
                  <DNACardText className="italic mb-3 text-lg">"{story.quote}"</DNACardText>
                  <p className="text-dna-blue-400 font-semibold">— {story.author}</p>
                </div>
              ))}
            </DNAGrid>
          </DNACard>
        </DNASection>

        {/* Why Grace Works */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-white mb-12 text-center font-serif">Why Grace Works</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Clarity over cleverness",
                description: "Short, direct language beats long speeches."
              },
              {
                title: "Boundaries are about your choices",
                description: "Not controlling others."
              },
              {
                title: "Repair > being right",
                description: "Own your part, name the impact, propose next steps."
              }
            ].map((item, index) => (
              <div key={index} className="backdrop-blur-sm bg-white/10 p-6 rounded-2xl shadow-2xl border-2 border-purple-400/30 text-center">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">{item.title}</h3>
                <p className="text-white/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compare Options */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">Compare Your Options</DNASectionTitle>
          <DNAGrid cols={2}>
            <div className="space-y-4">
              <DNACard className="p-6">
                <DNACardTitle className="text-red-400 mb-3">Friends</DNACardTitle>
                <DNACardText>Love you, but biased and inconsistent.</DNACardText>
              </DNACard>
              <DNACard className="p-6">
                <DNACardTitle className="text-red-400 mb-3">Random advice online</DNACardTitle>
                <DNACardText>Loud, conflicting, and not about your context.</DNACardText>
              </DNACard>
              <DNACard className="p-6">
                <DNACardTitle className="text-amber-400 mb-3">Therapy</DNACardTitle>
                <DNACardText>Valuable for diagnosis and deeper work; not always available on demand.</DNACardText>
              </DNACard>
            </div>
            <DNACard className="p-8">
              <DNACardTitle className="text-2xl text-dna-green-400 mb-4">Grace</DNACardTitle>
              <DNACardText className="text-lg">
                Immediate, private, evidence‑aligned coaching for day‑to‑day decisions and skills.
              </DNACardText>
            </DNACard>
          </DNAGrid>
        </DNASection>

        {/* FAQ */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">FAQ (Straight Answers)</DNASectionTitle>
          <div className="space-y-6">
            {[
              {
                q: "Is this therapy?",
                a: "No. Grace provides coaching and skills practice, not diagnosis or treatment."
              },
              {
                q: "Will anyone read my chats?",
                a: "We don't permanently store or review your conversations. Chats are processed in real time; your recent session history lives only in your browser tab while it's open."
              },
              {
                q: "What if I haven't taken the Dating DNA assessment?",
                a: "You can still use Grace. If you add results later, Grace will personalize while avoiding stereotypes."
              },
              {
                q: "Is it complicated to use?",
                a: "No. Type what's happening. Grace reflects, asks one question, and gives a plan with scripts."
              },
              {
                q: "Can I cancel?",
                a: "Yes, anytime. Your access remains through the end of your current billing cycle."
              },
              {
                q: "What if I can't access the coach after I pay?",
                a: "Contact support and we'll fix it quickly so you're never paying for broken access."
              }
            ].map((faq, index) => (
              <DNACard key={index} className="p-6">
                <DNACardTitle className="text-dna-blue-400 mb-3">Q: {faq.q}</DNACardTitle>
                <DNACardText>A: {faq.a}</DNACardText>
              </DNACard>
            ))}
          </div>
        </DNASection>

        {/* Safety & Ethics */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">Safety & Ethics</DNASectionTitle>
          <DNACard className="p-8">
            <DNAGrid cols={3}>
              <div>
                <h3 className="font-semibold text-rose-400 mb-3">Crisis Support</h3>
                <DNACardText className="text-sm">
                  If you mention self‑harm, harm to others, or domestic violence risk, Grace will pause coaching and show crisis resources immediately (988, 911, and national hotlines).
                </DNACardText>
              </div>
              <div>
                <h3 className="font-semibold text-rose-400 mb-3">Quick Exit</h3>
                <DNACardText className="text-sm">
                  Press Ctrl/Cmd + Esc to leave the page fast.
                </DNACardText>
              </div>
              <div>
                <h3 className="font-semibold text-rose-400 mb-3">Inclusion</h3>
                <DNACardText className="text-sm">
                  Judgment‑free guidance for all orientations and identities.
                </DNACardText>
              </div>
            </DNAGrid>
          </DNACard>
        </DNASection>

        {/* Pricing */}
        <DNASection className="text-center">
          <DNACard className="p-8">
            <DNAHeroTitle className="text-5xl mb-4">$19.99 per month</DNAHeroTitle>
            <DNAHeroSubtitle className="text-xl mb-6">Cancel anytime. No lock‑in.</DNAHeroSubtitle>
            <DNAButton
              onClick={handleSubscribe}
              variant="primary"
              size="large"
              className="px-12 py-4 text-lg"
            >
              Start Coaching with Grace — $19.99/month
            </DNAButton>
          </DNACard>
        </DNASection>

        {/* What Happens After Checkout */}
        <DNASection>
          <DNASectionTitle className="text-center mb-12">What Happens After Checkout</DNASectionTitle>
          <DNACard className="p-8">
            <div className="mb-6">
              <p className="text-lg text-dna-gray-200 mb-4">
                You'll return to the coach automatically. Your access unlocks.
              </p>
              <p className="text-lg text-dna-gray-200">
                Start your first session with any of these prompts:
              </p>
            </div>
            <DNAGrid cols={3}>
              {[
                "I need a boundary script for going slower—clear but kind.",
                "We keep arguing about weekends. Help me propose a plan and a repair.",
                "I'm anxious about texting first. Help me write a confident message."
              ].map((prompt, index) => (
                <DNACard key={index} className="p-4">
                  <DNACardText className="italic text-sm">"{prompt}"</DNACardText>
                </DNACard>
              ))}
            </DNAGrid>
          </DNACard>
        </DNASection>

        {/* Legal Reminder */}
        <div className="backdrop-blur-sm bg-white/10 border-2 border-amber-400/30 rounded-2xl p-6 mb-20 text-center shadow-2xl">
          <p className="text-white/90">
            <strong className="text-amber-400">Legal Reminder:</strong> Grace is coaching, not therapy or medical care. In emergencies, contact local services immediately.
          </p>
        </div>

        {/* Final Nudge */}
        <DNASection className="text-center">
          <DNAHeroTitle className="mb-6">
            You don't need more overthinking. You need a plan you'll actually use.
          </DNAHeroTitle>
          <DNAHeroSubtitle className="mb-8">
            Join Grace now and take the next right step.
          </DNAHeroSubtitle>
          <DNAButton
            onClick={handleSubscribe}
            variant="primary"
            size="large"
            className="px-12 py-6 text-xl"
          >
            Start Coaching with Grace — $19.99/month
          </DNAButton>
        </DNASection>

        {/* Secondary CTA */}
        <DNASection className="text-center">
          <DNAButtonGroup>
            <DNAButton
              onClick={handleSubscribe}
              variant="primary"
              size="large"
              className="px-8 py-4 text-lg"
            >
              Subscribe Now — $19.99/month
            </DNAButton>
            <DNAButton
              onClick={() => scrollToSection('how-it-works')}
              variant="secondary"
              size="large"
              className="px-8 py-4 text-lg"
            >
              See How It Works
            </DNAButton>
          </DNAButtonGroup>
        </DNASection>
      </DNAContainer>
    </div>
  );
}

export default Subscribe;
