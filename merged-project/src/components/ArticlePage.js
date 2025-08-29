import React from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';

const ArticleContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.05) 0%, rgba(196, 69, 105, 0.05) 50%, rgba(139, 92, 246, 0.05) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const ArticleContent = styled.div`
  width: 80%;
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 24px;
  padding: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 6px;
    background: linear-gradient(135deg, #ff6b9d 0%, #c44569 50%, #8b5cf6 100%);
  }

  @media (max-width: 768px) {
    width: 95%;
    padding: 2rem 1.5rem;
    margin: 0 auto;
  }
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  color: #ff6b9d;
  font-weight: 600;
  text-decoration: none;
  margin-bottom: 2rem;
  transition: all 0.3s ease;

  &:hover {
    color: #c44569;
    transform: translateX(-5px);
  }

  &::before {
    content: '← ';
    margin-right: 0.5rem;
  }
`;

const ArticleHeader = styled.div`
  margin-bottom: 3rem;
`;

const ArticleTitle = styled(motion.h1)`
  font-size: 2.8rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 1rem;
  line-height: 1.2;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
`;

const ArticleSubtitle = styled(motion.p)`
  font-size: 1.3rem;
  color: #4a5568;
  line-height: 1.6;
  font-weight: 500;
`;

const ArticleBody = styled.div`
  font-size: 1.1rem;
  line-height: 1.8;
  color: #2d3748;

  h2 {
    font-size: 1.8rem;
    font-weight: 700;
    color: #2d3748;
    margin: 2.5rem 0 1rem 0;
    padding-top: 1rem;
    border-top: 2px solid rgba(255, 107, 157, 0.1);
  }

  h3 {
    font-size: 1.4rem;
    font-weight: 600;
    color: #ff6b9d;
    margin: 2rem 0 1rem 0;
  }

  p {
    margin-bottom: 1.5rem;
  }

  ul {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  li {
    margin-bottom: 0.5rem;
  }

  strong {
    color: #2d3748;
    font-weight: 600;
  }

  em {
    color: #4a5568;
    font-style: italic;
  }

  .article-image {
    width: 100%;
    height: 300px;
    border-radius: 16px;
    margin: 2rem 0;
    object-fit: cover;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  }

  .image-caption {
    text-align: center;
    font-style: italic;
    color: #4a5568;
    margin-top: 0.5rem;
    margin-bottom: 2rem;
    font-size: 0.95rem;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }

  .stat-card {
    background: linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(196, 69, 105, 0.1) 50%, rgba(139, 92, 246, 0.1) 100%);
    padding: 1.5rem;
    border-radius: 12px;
    text-align: center;
    border: 1px solid rgba(255, 107, 157, 0.2);
  }

  .stat-number {
    font-size: 2rem;
    font-weight: 700;
    color: #ff6b9d;
    margin-bottom: 0.5rem;
  }

  .stat-label {
    color: #4a5568;
    font-weight: 500;
  }

  .comparison-table {
    width: 100%;
    border-collapse: collapse;
    margin: 2rem 0;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }

  .comparison-table th {
    background: linear-gradient(135deg, #ff6b9d 0%, #c44569 50%, #8b5cf6 100%);
    color: white;
    padding: 1rem;
    text-align: left;
    font-weight: 600;
  }

  .comparison-table td {
    padding: 1rem;
    border-bottom: 1px solid rgba(255, 107, 157, 0.1);
    background: white;
  }

  .comparison-table tr:nth-child(even) td {
    background: rgba(255, 107, 157, 0.02);
  }
`;

// Removed unused styled components (HighlightBox, QuoteBox, ExampleBox) to fix ESLint warnings

const CTAButton = styled(motion.button)`
  background: linear-gradient(135deg, #ff6b9d 0%, #c44569 50%, #8b5cf6 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 10px 30px rgba(255, 107, 157, 0.3);
  transition: all 0.3s ease;
  margin-top: 2rem;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(255, 107, 157, 0.4);
  }
`;

const articles = {
  'marketplace-problem': {
    title: "The Dating Marketplace Problem - Why Self-Awareness is Everything",
    subtitle: "The Fatal Flaw in Modern Dating: Dating Without Self-Knowledge",
    content: `
      <h2>The Marketplace Reality Nobody Talks About</h2>
      <p>Dating is fundamentally a marketplace. But unlike any other market, participants have almost zero understanding of their own product positioning.</p>

      <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Modern dating marketplace with people on phones" class="article-image">
      <p class="image-caption">The modern dating marketplace: more options than ever, but less self-knowledge than ever</p>

      <h2>The Brutal Truth</h2>
      <ul>
        <li><strong>You're simultaneously the buyer and the product</strong></li>
        <li><strong>You're making purchasing decisions without knowing what you're selling</strong></li>
        <li><strong>You're competing in a market without understanding your competitive advantages</strong></li>
        <li><strong>You're targeting customers without knowing your ideal customer profile</strong></li>
      </ul>

      <h2>How This Plays Out in Real Life</h2>
      
      <h3>The "Shopping List" Delusion</h3>
      <p>Most people create dating criteria like a wish list:</p>
      <QuoteBox>"I want someone who's funny, successful, attractive, kind..."</QuoteBox>
      <p>But they never ask: <strong>"What do I offer that would attract this person?"</strong></p>
      <p><em>Result: Chasing people who are objectively out of their league or incompatible</em></p>

      <h3>The "One-Size-Fits-All" Strategy</h3>
      <p>People use the same approach for everyone:</p>
      <ul>
        <li>Same dating app photos</li>
        <li>Same conversation style</li>
        <li>Same first date routine</li>
      </ul>
      <p>But they never ask: <strong>"What type of person would this actually appeal to?"</strong></p>
      <p><em>Result: Attracting the wrong people or no one at all</em></p>

      <h3>The "Unicorn Hunt" Problem</h3>
      <p>People look for their "perfect match" without understanding:</p>
      <ul>
        <li>What personality type naturally meshes with theirs</li>
        <li>What their relationship strengths and weaknesses are</li>
        <li>What kind of partner would complement vs. clash with them</li>
      </ul>
      <p><em>Result: Endless dating with no lasting connections</em></p>

      <h2>The Business Analogy That Makes It Clear</h2>
      <p>Imagine trying to run a business where you:</p>
      <ul>
        <li>Don't know your target market</li>
        <li>Can't articulate your value proposition</li>
        <li>Have no idea what makes you different from competitors</li>
        <li>Try to appeal to everyone instead of your ideal customer</li>
      </ul>
      <p>That business would fail immediately. Yet this is exactly how most people date.</p>

      <h2>Why Traditional Dating Advice Fails</h2>
      
      <h3>Generic Advice Assumes Generic People</h3>
      <ul>
        <li><strong>"Be confident"</strong> — but confidence looks different for introverts vs. extroverts</li>
        <li><strong>"Be yourself"</strong> — but which version of yourself? In what context?</li>
        <li><strong>"Put yourself out there"</strong> — but where? To whom?</li>
      </ul>

      <h3>It Ignores Market Positioning</h3>
      <ul>
        <li>No analysis of your dating "demographic"</li>
        <li>No strategy for your specific personality type</li>
        <li>No understanding of where your type naturally thrives</li>
        <li>No recognition that different approaches work for different people</li>
      </ul>

      <h2>The Dating DNA Solution: Know Thy Product</h2>
      
      <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="DNA helix representing Dating DNA framework" class="article-image">
      <p class="image-caption">Your Dating DNA: The blueprint for authentic connection and strategic dating</p>

      <h3>Understanding Your "Product Specs"</h3>
      <p>Your Dating DNA reveals:</p>
      <ul>
        <li><strong>Social Energy:</strong> How you naturally connect (your networking style)</li>
        <li><strong>Attraction Style:</strong> What draws you in (your selection criteria)</li>
        <li><strong>Decision Filter:</strong> How you evaluate partners (your assessment process)</li>
        <li><strong>Relationship Pace:</strong> Your development timeline (your sales cycle)</li>
      </ul>

      <h3>Market Positioning Strategy</h3>
      <p>Once you know your DNA:</p>
      <ul>
        <li><strong>Target Market:</strong> Where to find compatible people</li>
        <li><strong>Value Proposition:</strong> What makes you attractive to your type</li>
        <li><strong>Competitive Advantage:</strong> What you offer that others don't</li>
        <li><strong>Go-to-Market Strategy:</strong> How to present yourself authentically</li>
      </ul>

      <HighlightBox>
        <h3>Product-Market Fit for Romance</h3>
        <p><strong>Stop trying to be everything to everyone. Start being exactly what your ideal match is looking for.</strong></p>
      </HighlightBox>

      <h2>Real Examples of the Problem</h2>
      
      <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="People on dating apps showing the mismatch problem" class="article-image">
      <p class="image-caption">The mismatch problem: trying to be someone you're not attracts the wrong people</p>

      <h3>The Mismatch Scenarios</h3>
      
      <ExampleBox>
        <h4>The Strategic Connector (CPLS) trying to be spontaneous</h4>
        <ul>
          <li>Goes on "adventurous" dates they hate</li>
          <li>Attracts free-spirited types who find them boring</li>
          <li><strong>Better strategy:</strong> Own the planning, attract people who value organization</li>
        </ul>
      </ExampleBox>

      <ExampleBox>
        <h4>The Gentle Romantic (FPHO) trying to be "confident and direct"</h4>
        <ul>
          <li>Forces aggressive dating app approach</li>
          <li>Attracts dominant types who overwhelm them</li>
          <li><strong>Better strategy:</strong> Lean into authenticity, attract people who value depth</li>
        </ul>
      </ExampleBox>

      <ExampleBox>
        <h4>The Passionate Explorer (CTHO) trying to be "practical and stable"</h4>
        <ul>
          <li>Creates boring dating profiles</li>
          <li>Attracts logical types who can't match their energy</li>
          <li><strong>Better strategy:</strong> Show the passion, attract fellow dreamers</li>
        </ul>
      </ExampleBox>

      <h2>The Market Research You've Never Done</h2>
      <p><strong>Questions People Never Ask Themselves:</strong></p>
      <ul>
        <li>What's my dating personality type, and who naturally meshes with that?</li>
        <li>What environments bring out my best self in romantic contexts?</li>
        <li>What are my actual relationship strengths vs. what I think they should be?</li>
        <li>Who would find my authentic self irresistible vs. tolerable?</li>
        <li>What's my realistic league based on what I actually offer?</li>
      </ul>

      <h2>The Self-Awareness Gap</h2>
      <p>Most people can tell you:</p>
      <ul>
        <li>Their career strengths and weaknesses</li>
        <li>Their ideal job environment</li>
        <li>Their professional value proposition</li>
        <li>Their target industry and role</li>
      </ul>
      <p>But ask them about their:</p>
      <ul>
        <li>Dating personality</li>
        <li>Ideal relationship environment</li>
        <li>Romantic value proposition</li>
        <li>Target partner profile</li>
      </ul>
      <p><em>→ Blank stares.</em></p>

      <table class="comparison-table">
        <thead>
          <tr>
            <th>Career Self-Awareness</th>
            <th>Dating Self-Awareness</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>✅ Know their strengths</td>
            <td>❌ Guess their appeal</td>
          </tr>
          <tr>
            <td>✅ Understand their value</td>
            <td>❌ Hope for the best</td>
          </tr>
          <tr>
            <td>✅ Target specific roles</td>
            <td>❌ Cast wide net</td>
          </tr>
          <tr>
            <td>✅ Optimize their approach</td>
            <td>❌ Use same strategy for everyone</td>
          </tr>
        </tbody>
      </table>

      <h2>Why This Matters More Than Ever</h2>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">73%</div>
          <div class="stat-label">of people can't articulate their dating value proposition</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">89%</div>
          <div class="stat-label">use the same approach for everyone they date</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">67%</div>
          <div class="stat-label">have no idea what makes them attractive to their ideal match</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">91%</div>
          <div class="stat-label">repeat the same dating mistakes endlessly</div>
        </div>
      </div>

      <h3>The Modern Dating Paradox</h3>
      <ul>
        <li>More options than ever (apps, social media, expanded social circles)</li>
        <li>Less self-knowledge than ever (no cultural scripts, infinite choice paralysis)</li>
        <li>Higher expectations (social media comparison, endless options)</li>
        <li>Lower success rates (more dating, fewer lasting relationships)</li>
      </ul>

      <h3>The Efficiency Problem</h3>
      <p>Without self-knowledge:</p>
      <ul>
        <li>You waste time on incompatible people</li>
        <li>You present yourself inauthentically</li>
        <li>You make poor partner selections</li>
        <li>You repeat the same mistakes endlessly</li>
      </ul>

      <h2>The Dating DNA Advantage</h2>
      
      <h3>Market Intelligence</h3>
      <p>Know exactly:</p>
      <ul>
        <li>Who you appeal to naturally</li>
        <li>Where to find those people</li>
        <li>How to present your authentic self attractively</li>
        <li>What red flags to watch for</li>
      </ul>

      <h3>Competitive Positioning</h3>
      <ul>
        <li>Compete on personality fit</li>
        <li>Leverage your unique strengths</li>
        <li>Target your ideal niche market</li>
        <li>Build sustainable competitive advantages</li>
      </ul>

      <h3>Customer (Partner) Acquisition Strategy</h3>
      <ul>
        <li>Clear ideal customer profile</li>
        <li>Targeted messaging (conversation style)</li>
        <li>Optimized channels (where to meet)</li>
        <li>Qualified leads (compatible people only)</li>
      </ul>

      <h2>The Bottom Line</h2>
      <QuoteBox>You can't market a product you don't understand to customers you don't know.</QuoteBox>
      <p>Dating without self-knowledge is like launching a startup without market research. You might get lucky, but you're far more likely to waste time, money, and emotional energy on the wrong audience.</p>
      <p><strong>Dating DNA gives you the market research you've never done on yourself.</strong> It reveals not just who you are, but how to position that authentically in the dating marketplace to attract the right people and repel the wrong ones.</p>
      
      <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Successful couple showing the result of strategic dating" class="article-image">
      <p class="image-caption">The result of strategic dating: authentic connections that last</p>

      <HighlightBox>
        <h3>Stop dating blind. Start dating strategically.</h3>
      </HighlightBox>
    `
  },
  'empowerment-tool': {
    title: "Dating DNA: The Ultimate Empowerment Tool",
    subtitle: "Stop Playing Dating Roulette. Start Playing to Your Strengths.",
    content: `
      <h2>The Power of Authentic Self-Knowledge</h2>
      <p>The most empowering thing you can do in dating? Know exactly who you are and own it completely.</p>

      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Confident person showing empowerment through self-knowledge" class="article-image">
      <p class="image-caption">The power of authentic self-knowledge: when you know who you are, you become unstoppable</p>

      <p>When you know your Dating DNA, you gain:</p>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-number">Unshakeable</div>
          <div class="stat-label">Confidence</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">Crystal</div>
          <div class="stat-label">Clear Direction</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">Magnetic</div>
          <div class="stat-label">Authenticity</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">Bulletproof</div>
          <div class="stat-label">Standards</div>
        </div>
      </div>

      <h3>Unshakeable Confidence</h3>
      <ul>
        <li>No more second-guessing yourself on dates</li>
        <li>No more trying to be someone you're not</li>
        <li>Complete clarity on your natural strengths</li>
        <li><strong>Power source:</strong> "This is who I am, and I'm amazing at it"</li>
      </ul>

      <h3>Crystal Clear Direction</h3>
      <ul>
        <li>Know exactly where to find your people</li>
        <li>Stop wasting energy on wrong-fit situations</li>
        <li>Make dating decisions from strength, not desperation</li>
        <li><strong>Power source:</strong> "I know exactly what I'm looking for and where to find it"</li>
      </ul>

      <h3>Magnetic Authenticity</h3>
      <ul>
        <li>Attract people who love your real personality</li>
        <li>Repel incompatible matches before you waste time</li>
        <li>Present yourself in your most attractive light</li>
        <li><strong>Power source:</strong> "The right people can't resist the real me"</li>
      </ul>

      <h3>Bulletproof Standards</h3>
      <ul>
        <li>Never settle for less than true compatibility again</li>
        <li>Recognize red flags specific to your type</li>
        <li>Know your non-negotiables with confidence</li>
        <li><strong>Power source:</strong> "I know my worth and what I deserve"</li>
      </ul>

      <h2>The Mindset Shift: From Victim to Victor</h2>
      
      <table class="comparison-table">
        <thead>
          <tr>
            <th>Before Dating DNA (Playing Victim)</th>
            <th>After Dating DNA (Playing Victor)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>"Why don't they like me?"</td>
            <td>"Are we actually compatible?"</td>
          </tr>
          <tr>
            <td>"What's wrong with me?"</td>
            <td>"What's my unique value proposition?"</td>
          </tr>
          <tr>
            <td>"Dating just doesn't work for me"</td>
            <td>"I know exactly how to date strategically"</td>
          </tr>
          <tr>
            <td>"I must not be attractive enough"</td>
            <td>"I'm attractive to the right people"</td>
          </tr>
          <tr>
            <td>"Maybe I should lower my standards"</td>
            <td>"I have high standards because I know my worth"</td>
          </tr>
        </tbody>
      </table>

      <h2>Real Empowerment Stories</h2>

      <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="People celebrating their authentic selves" class="article-image">
      <p class="image-caption">Real empowerment: when people embrace their authentic dating personality</p>

      <ExampleBox>
        <h4>The Strategic Connector (CPLS)</h4>
        <p><strong>Before:</strong> Felt "too intense" and "too organized"</p>
        <p><strong>After:</strong> Owned planning skills and attracted partners who valued leadership</p>
        <p><strong>Empowerment:</strong> "I stopped trying to be laid-back and started attracting people who love that I have my life together."</p>
      </ExampleBox>

      <ExampleBox>
        <h4>The Gentle Romantic (FPHO)</h4>
        <p><strong>Before:</strong> Thought he was "too emotional" and "not masculine enough"</p>
        <p><strong>After:</strong> Leveraged emotional intelligence for deeper connections</p>
        <p><strong>Empowerment:</strong> "My sensitivity isn't a weakness — it's exactly what the right person is looking for."</p>
      </ExampleBox>

      <ExampleBox>
        <h4>The Passionate Explorer (CTHO)</h4>
        <p><strong>Before:</strong> Toned down enthusiasm to appear "more practical"</p>
        <p><strong>After:</strong> Led with vision and attracted fellow dreamers</p>
        <p><strong>Empowerment:</strong> "I stopped pretending to be boring and started attracting fellow dreamers."</p>
      </ExampleBox>

      <h2>The Four Pillars of Dating DNA Empowerment</h2>

      <h3>1. Social Energy Empowerment — Know Your Natural Networking Style</h3>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h4>Connector Power</h4>
          <ul>
            <li>Own your ability to meet people everywhere</li>
            <li>Leverage your social energy as a superpower</li>
            <li>Stop feeling guilty for wanting variety and options</li>
          </ul>
          <p><strong>Mindset:</strong> "I'm a people magnet and that's my advantage"</p>
        </div>
        <div class="stat-card">
          <h4>Focuser Power</h4>
          <ul>
            <li>Own your depth and quality-over-quantity approach</li>
            <li>Leverage your ability to create meaningful connections</li>
            <li>Stop forcing yourself into draining social situations</li>
          </ul>
          <p><strong>Mindset:</strong> "I create profound connections and that's my gift"</p>
        </div>
      </div>

      <h3>2. Attraction Style Empowerment — Know What Genuinely Draws You</h3>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h4>Present-Focused Power</h4>
          <ul>
            <li>Own your practical compatibility standards</li>
            <li>Leverage your ability to assess real-world fit</li>
            <li>Stop feeling shallow for valuing lifestyle alignment</li>
          </ul>
          <p><strong>Mindset:</strong> "I see reality clearly and choose wisely"</p>
        </div>
        <div class="stat-card">
          <h4>Potential-Focused Power</h4>
          <ul>
            <li>Own your visionary romantic spirit</li>
            <li>Leverage your ability to see people's hidden depths</li>
            <li>Stop settling for surface-level connections</li>
          </ul>
          <p><strong>Mindset:</strong> "I inspire growth and find diamonds in the rough"</p>
        </div>
      </div>

      <h3>3. Decision Filter Empowerment — Know Your Natural Evaluation Style</h3>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h4>Logic-Driven Power</h4>
          <ul>
            <li>Own your analytical relationship approach</li>
            <li>Leverage your ability to assess long-term compatibility</li>
            <li>Stop feeling guilty for having practical standards</li>
          </ul>
          <p><strong>Mindset:</strong> "I make smart relationship choices that last"</p>
        </div>
        <div class="stat-card">
          <h4>Heart-Driven Power</h4>
          <ul>
            <li>Own your emotional intelligence and intuition</li>
            <li>Leverage your ability to feel true compatibility</li>
            <li>Stop second-guessing your gut feelings</li>
          </ul>
          <p><strong>Mindset:</strong> "I trust my heart and it leads me to real love"</p>
        </div>
      </div>

      <h3>4. Relationship Pace Empowerment — Know Your Natural Timeline</h3>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h4>Structured Power</h4>
          <ul>
            <li>Own your need for clarity and progression</li>
            <li>Leverage your ability to build stable relationships</li>
            <li>Stop feeling needy for wanting definition</li>
          </ul>
          <p><strong>Mindset:</strong> "I create secure, intentional relationships"</p>
        </div>
        <div class="stat-card">
          <h4>Organic Power</h4>
          <ul>
            <li>Own your flexible, natural approach to love</li>
            <li>Leverage your ability to let relationships unfold beautifully</li>
            <li>Stop forcing artificial timelines</li>
          </ul>
          <p><strong>Mindset:</strong> "I let love develop authentically and perfectly"</p>
        </div>
      </div>

      <h2>The Confidence Multiplier Effect</h2>
      <p>When You Own Your Dating DNA...</p>

      <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Confident dating with authentic self-expression" class="article-image">
      <p class="image-caption">The confidence multiplier effect: when you own your authentic self, everything changes</p>

      <h3>In Dating Apps:</h3>
      <ul>
        <li>Write profiles that attract your exact type</li>
        <li>Use photos that highlight your authentic personality</li>
        <li>Message with confidence knowing you're perfect for some people</li>
      </ul>

      <h3>On First Dates:</h3>
      <ul>
        <li>Show up as your genuine self from minute one</li>
        <li>Ask the right questions for your compatibility needs</li>
        <li>Leave knowing if there's real potential or not</li>
      </ul>

      <h3>In Relationships:</h3>
      <ul>
        <li>Communicate your needs without apology</li>
        <li>Choose partners who celebrate your personality</li>
        <li>Build relationships that enhance rather than drain you</li>
      </ul>

      <h3>In Life:</h3>
      <ul>
        <li>Stop trying to be someone else's version of attractive</li>
        <li>Invest energy only in promising connections</li>
        <li>Develop unshakeable self-worth in romantic contexts</li>
      </ul>

      <h2>The Liberation of Knowing Who You Are</h2>

      <div class="stats-grid">
        <div class="stat-card">
          <h4>You Stop:</h4>
          <ul>
            <li>Trying to appeal to everyone</li>
            <li>Apologizing for your personality</li>
            <li>Dating people who don't appreciate you</li>
            <li>Wondering what's wrong with you</li>
          </ul>
        </div>
        <div class="stat-card">
          <h4>You Start:</h4>
          <ul>
            <li>Attracting people who love your real self</li>
            <li>Celebrating your unique romantic strengths</li>
            <li>Choosing partners who enhance your life</li>
            <li>Knowing exactly what makes you irresistible</li>
          </ul>
        </div>
      </div>

      <h2>Your Dating DNA Is Your Romantic Superpower</h2>

      <HighlightBox>
        <h3>The Truth:</h3>
        <p>There's nothing wrong with your dating approach. You've just been using it in the wrong marketplace, with the wrong people, at the wrong times.</p>
        
        <h3>The Empowerment:</h3>
        <p>Your Dating DNA reveals how to leverage your natural personality as your greatest romantic asset.</p>
        
        <h3>The Result:</h3>
        <p>Instead of trying to fix yourself, you optimize your authentic self.<br>
        Instead of lowering your standards, you raise your self-awareness.<br>
        Instead of settling for whoever will have you, you attract people who can't get enough of the real you.</p>
      </HighlightBox>

      <h2>The Most Empowering Realization</h2>
      
      <QuoteBox>You don't need to change who you are to find love.<br>
      You need to understand who you are and present that powerfully.</QuoteBox>

      <p>Your Dating DNA isn't about fixing your flaws – it's about weaponizing your strengths.<br>
      Your personality isn't the problem – it's the solution.<br>
      The right person isn't going to tolerate your quirks – they're going to be addicted to them.</p>

      <img src="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Happy couple showing the result of authentic connection" class="article-image">
      <p class="image-caption">The result of authentic empowerment: relationships built on real compatibility and mutual appreciation</p>

      <HighlightBox>
        <h3>Stop trying to be lovable to everyone.<br>
        Start being irresistible to the right someone.</h3>
        <p><strong>That's the power of knowing your Dating DNA.</strong></p>
      </HighlightBox>
    `
  },
  'informed-trauma': {
    title: "Breaking Free from Informed Trauma in Dating",
    subtitle: "The Hidden Force Sabotaging Your Love Life: Informed Trauma — Why You Keep Choosing the Same Wrong Person (Even When You Know Better)",
    content: `
      <h2>The Hidden Force Sabotaging Your Love Life: Informed Trauma</h2>
      <p><strong>Why You Keep Choosing the Same Wrong Person (Even When You Know Better)</strong></p>
      <p>You’ve read the books. You’ve been to therapy. You know what healthy relationships look like.</p>
      <p>So why do you keep ending up with:</p>
      <ul>
        <li>The emotionally unavailable who feel “mysterious and challenging”</li>
        <li>The narcissists who seem “confident and exciting” at first</li>
        <li>The people-pleasers who feel “safe” but leave you feeling empty</li>
        <li>The drama creators whose chaos feels like “passion”</li>
        <li>The commitment-phobes who keep you “fighting for love”</li>
      </ul>
      <p><strong>You’re not stupid. You’re not weak. You’re operating from informed trauma.</strong></p>

      <h2>What is Informed Trauma?</h2>
      <p><strong>The Science:</strong><br>
      Your nervous system learned to associate certain relationship patterns with “love” early in life. Even when your conscious mind knows these patterns are unhealthy, your unconscious mind recognizes them as “familiar” and therefore “safe.”</p>
      <p><strong>The Result:</strong></p>
      <ul>
        <li><strong>Healthy</strong> feels boring (because calm wasn’t what love looked like growing up)</li>
        <li><strong>Drama</strong> feels exciting (because chaos was how you knew people cared)</li>
        <li><strong>Unavailable</strong> feels intriguing (because you learned love meant earning and proving)</li>
        <li><strong>Consistent</strong> feels suspicious (because reliable wasn’t your experience of care)</li>
      </ul>
      <p><strong>The Cruel Irony:</strong><br>
      The more self-aware you become, the more frustrated you get with yourself. You know what you should want, but you’re still drawn to what hurts you.</p>

      <h2>The Informed Trauma Patterns in Dating</h2>
      <h3>Pattern 1: The Anxiety Addiction</h3>
      <ul>
        <li><strong>What it looks like:</strong> Only feeling “chemistry” with people who make you anxious</li>
        <li><strong>The trauma inform:</strong> You learned that love = worry, uncertainty, walking on eggshells</li>
        <li><strong>Why therapy isn’t enough:</strong> Your nervous system still equates anxiety with attraction</li>
        <li><strong>The dating result:</strong> Calm, secure people feel “boring” while chaotic people feel “exciting”</li>
      </ul>
      <h3>Pattern 2: The Earning Love Script</h3>
      <ul>
        <li><strong>What it looks like:</strong> Attracted to people who are hard to pin down or commit</li>
        <li><strong>The trauma inform:</strong> You learned that love must be earned, fought for, proven</li>
        <li><strong>Why therapy isn’t enough:</strong> Your system doesn’t recognize freely given love as “real”</li>
        <li><strong>The dating result:</strong> Available people feel “too easy” while unavailable people feel “worth it”</li>
      </ul>
      <h3>Pattern 3: The Crisis Bonding Trap</h3>
      <ul>
        <li><strong>What it looks like:</strong> Relationships only feel “deep” when there’s drama or problems to solve</li>
        <li><strong>The trauma inform:</strong> You learned that intensity = intimacy, problems = connection</li>
        <li><strong>Why therapy isn’t enough:</strong> Peace feels like disconnection to your nervous system</li>
        <li><strong>The dating result:</strong> Healthy people feel “surface level” while problematic people feel “soulmates”</li>
      </ul>
      <h3>Pattern 4: The Hypervigilance Attraction</h3>
      <ul>
        <li><strong>What it looks like:</strong> Drawn to people who keep you guessing, analyzing, trying to figure them out</li>
        <li><strong>The trauma inform:</strong> You learned that love meant constant monitoring for threats or changes</li>
        <li><strong>Why therapy isn’t enough:</strong> Your system is addicted to the mental stimulation of uncertainty</li>
        <li><strong>The dating result:</strong> Predictable people feel “dull” while unpredictable people feel “fascinating”</li>
      </ul>

      <h2>Why Traditional Dating Advice Fails</h2>
      <p><strong>The Conscious vs. Unconscious Split:</strong></p>
      <ul>
        <li>Conscious mind: “I want someone kind, consistent, and emotionally available”</li>
        <li>Unconscious programming: “That feels boring and scary, where’s the familiar chaos?”</li>
      </ul>
      <p><strong>The Chemistry Confusion:</strong></p>
      <ul>
        <li>What you call “chemistry” is often your nervous system recognizing familiar trauma patterns</li>
        <li>What you call “boring” is often your system not recognizing healthy as “love”</li>
        <li>What you call “butterflies” is often anxiety from triggered attachment wounds</li>
      </ul>
      <p><strong>The Self-Sabotage Spiral:</strong></p>
      <ol>
        <li>Meet someone healthy → Feel nothing/bored</li>
        <li>Meet someone familiar → Feel “chemistry”</li>
        <li>Choose the familiar → Get hurt again</li>
        <li>Blame yourself → Feel more broken</li>
        <li>Try harder to want healthy → Still feel nothing</li>
        <li>Conclude you’re “damaged” → Repeat cycle</li>
      </ol>

      <h2>The Dating DNA Solution: Rewiring Attraction Through Self-Knowledge</h2>
      <h3>Beyond Trauma Awareness to Personality Clarity</h3>
      <p><strong>The Problem with Trauma Work Alone:</strong> Knowing your patterns doesn’t automatically change your attractions. You can understand WHY you’re drawn to unavailable people without knowing WHO you’re actually compatible with.</p>
      <p><strong>The Dating DNA Advantage:</strong> Your personality type reveals what healthy attraction <strong>should</strong> feel like for <strong>you</strong>, giving your nervous system a new template to recognize as “right.”</p>

      <h3>How Your Dating DNA Breaks Trauma Patterns</h3>
      <p><strong>Social Energy DNA Override:</strong></p>
      <ul>
        <li><strong>Connector Trauma Pattern</strong> → Attracted to people who make you work for attention<br>
        <em>DNA Empowerment</em> → You thrive with socially engaging people; that’s compatibility, not “neediness”</li>
        <li><strong>Focuser Trauma Pattern</strong> → Attracted to people who overwhelm you with intensity<br>
        <em>DNA Empowerment</em> → You thrive with deeper, calmer connections; that’s nourishing, not “boring”</li>
      </ul>
      <p><strong>Attraction Style DNA Override:</strong></p>
      <ul>
        <li><strong>Present-Focused Trauma Pattern</strong> → Attracted to “projects” you can fix<br>
        <em>DNA Empowerment</em> → You value current stability; that’s wisdom, not “shallowness”</li>
        <li><strong>Potential-Focused Trauma Pattern</strong> → Attracted to resistant people you hope will change<br>
        <em>DNA Empowerment</em> → You see growth potential in willing people, not resistant ones</li>
      </ul>
      <p><strong>Decision Filter DNA Override:</strong></p>
      <ul>
        <li><strong>Logic-Driven Trauma Pattern</strong> → Attracted to emotional chaos you try to solve<br>
        <em>DNA Empowerment</em> → You thrive with rational communicators; that’s healthy, not “cold”</li>
        <li><strong>Heart-Driven Trauma Pattern</strong> → Attracted to people who dismiss your emotions<br>
        <em>DNA Empowerment</em> → You need emotional intelligence; that’s essential, not “dramatic”</li>
      </ul>
      <p><strong>Relationship Pace DNA Override:</strong></p>
      <ul>
        <li><strong>Structured Trauma Pattern</strong> → Attracted to avoidant partners<br>
        <em>DNA Empowerment</em> → You need clarity and progression; that’s compatibility, not “pushiness”</li>
        <li><strong>Organic Trauma Pattern</strong> → Attracted to partners who pressure early commitment<br>
        <em>DNA Empowerment</em> → You need time to unfold; that’s your rhythm, not “commitment phobia”</li>
      </ul>

      <h2>Real Transformation Stories</h2>
      <p><strong>Lisa (FPHS – Devoted Caretaker)</strong><br>
      <em>Trauma Pattern:</em> Attracted to narcissists who needed “fixing”<br>
      <em>Breakthrough:</em> Learned her care should go to people who appreciate it<br>
      <em>Result:</em> “I learned the difference between someone who needs care and someone who treasures it”</p>
      <p><strong>David (CTLS – Visionary Partner)</strong><br>
      <em>Trauma Pattern:</em> Attracted to dream‑crushers<br>
      <em>Breakthrough:</em> Realized his ambition needs a supporter<br>
      <em>Result:</em> “I stopped trying to convince people to believe in me and found someone who already did”</p>
      <p><strong>Rachel (FPLO – Independent Authentic)</strong><br>
      <em>Trauma Pattern:</em> Attracted to controlling partners<br>
      <em>Breakthrough:</em> Learned the right person celebrates her autonomy<br>
      <em>Result:</em> “The right person wouldn’t want to change me; they’d want to grow alongside me”</p>

      <h2>The Rewiring Process: From Trauma Informed to DNA Informed</h2>
      <ol>
        <li><strong>Recognize the Pattern</strong><br>
        Old: “I’m attracted to unavailable people” → New: “My nervous system mistakes anxiety for chemistry”</li>
        <li><strong>Understand Your DNA</strong><br>
        Old: “I should want stable, boring people” → New: “I need to know what healthy attraction looks like for <strong>my</strong> type”</li>
        <li><strong>Practice New Recognition</strong><br>
        Old: “This feels familiar (choose them)” → New: “This aligns with my DNA (choose them)”</li>
        <li><strong>Retrain Your Nervous System</strong><br>
        Old: Anxiety = attraction, calm = boring → New: DNA alignment = attraction, trauma pattern = red flag</li>
        <li><strong>Trust the Process</strong><br>
        Old: “If it’s not dramatic, it’s not real love” → New: “If it aligns with my DNA, it’s right for me”</li>
      </ol>

      <h2>The Dating DNA Advantage Over Therapy Alone</h2>
      <p><strong>Therapy Tells You What’s Wrong:</strong></p>
      <ul>
        <li>“You’re attracted to unavailable people because of your father”</li>
        <li>“You create drama because chaos feels like home”</li>
        <li>“You self-sabotage because you don’t feel worthy”</li>
      </ul>
      <p><strong>Dating DNA Tells You What’s Right:</strong></p>
      <ul>
        <li>“You thrive with [specific personality type] due to natural compatibility”</li>
        <li>“You need [specific communication style] to feel secure”</li>
        <li>“You’re drawn to [specific traits] when they’re healthy versions”</li>
      </ul>
      <p><strong>The Healing Integration:</strong><br>
      Therapy + Dating DNA = Complete Transformation<br>
      Understand wounds <strong>and</strong> authentic preferences<br>
      Heal patterns <strong>and</strong> discover genuine compatibility<br>
      Stop choosing from trauma <strong>and</strong> start choosing from self‑knowledge</p>

      <h2>Breaking Free: The New Attraction Template</h2>
      <p><strong>Instead of Asking:</strong></p>
      <ul>
        <li>“Do they feel familiar?” (trauma informed)</li>
        <li>“Do I feel anxious?” (trauma informed)</li>
        <li>“Do I need to prove myself?” (trauma informed)</li>
      </ul>
      <p><strong>Start Asking:</strong></p>
      <ul>
        <li>“Does this align with my Dating DNA?” (authentically informed)</li>
        <li>“Do I feel energized or drained?” (personality informed)</li>
        <li>“Are they celebrating or trying to change me?” (compatibility informed)</li>
      </ul>

      <h2>The Liberation Moment</h2>
      <p><strong>The Realization:</strong> You don’t need to be attracted to what hurt you. You can be attracted to what heals you.</p>
      <p><strong>The Permission:</strong> You can trust attraction that feels calm, secure, and easy. That’s not “settling” – that’s alignment.</p>
      <p><strong>The Truth:</strong> Chemistry based on trauma patterns isn’t real chemistry. Chemistry based on personality compatibility is sustainable attraction.</p>
      <p><strong>The Freedom:</strong> You can stop fighting against your nervous system and start retraining it with better information.</p>

      <h2>Your Dating DNA: The Antidote to Informed Trauma</h2>
      <p>Stop choosing from your wounds. Start choosing from your wisdom.</p>
      <p>Your Dating DNA doesn’t just tell you who you are – it tells you what healthy love looks like <strong>for you</strong>. It gives your nervous system a new template to recognize as “right” and “safe.”</p>
      <p><strong>The most healing thing you can do?</strong> Learn to be attracted to what’s actually good for you.</p>
      <p><strong>Ready to break free?</strong> Discover your Dating DNA today.</p>
    `
  },
  'choose-powerfully': {
    title: "Stop Choosing Wrong. Start Choosing Powerfully.",
    subtitle: "The Painful Truth About Wrong Choosing (And How to Stop)",
    content: `
      <h2>The Pattern You Can't Escape</h2>
      <p>You keep choosing the same type of wrong person, over and over again:</p>
      <ul>
        <li>The emotionally unavailable who seem mysterious and exciting</li>
        <li>The "projects" you think you can fix or inspire to change</li>
        <li>The safe choices who bore you but seem "practical"</li>
        <li>The dramatic ones whose chaos you mistake for passion</li>
        <li>The opposites who seem fascinating but exhaust you long-term</li>
      </ul>
      <p><strong>You’re not broken. You’re just choosing blind.</strong></p>

      <h2>Why Smart People Keep Making Wrong Choices</h2>
      <p><strong>Unconscious Attraction Patterns:</strong></p>
      <ul>
        <li>Mistaking intensity for compatibility</li>
        <li>Confusing novelty with genuine attraction</li>
        <li>Choosing from insecurity instead of authentic desire</li>
        <li>Chasing what you think you “should” want vs. what actually works</li>
      </ul>
      <p><strong>The Self-Awareness Gap:</strong><br>
      We know our career, food, and entertainment preferences—but most people have no idea what their romantic compatibility patterns are.</p>

      <h2>The Market Research You’ve Never Done</h2>
      <ul>
        <li>Which personality types mesh with yours?</li>
        <li>What environments bring out your best romantic self?</li>
        <li>Which red flags are unique to your personality?</li>
        <li>Who would find your authentic self irresistible?</li>
      </ul>

      <h2>The Cost of Wrong Choosing</h2>
      <p><strong>Emotional Toll:</strong> heartbreak, self-doubt, exhaustion, cynicism.</p>
      <p><strong>Time & Energy Waste:</strong> years invested in doomed relationships, missed opportunities.</p>
      <p><strong>The Confidence Spiral:</strong> each wrong choice erodes trust in yourself.</p>

      <h2>The Dating DNA Solution: Choose from Power, Not Patterns</h2>
      <ul>
        <li><strong>Choose with Clarity</strong> – See your real compatibility patterns and avoid wrong types.</li>
        <li><strong>Choose with Purpose</strong> – Target personality types and environments that suit you.</li>
        <li><strong>Choose with Confidence</strong> – Trust your instincts because they’re informed.</li>
        <li><strong>Choose with Standards</strong> – Set boundaries from personality science, not guesswork.</li>
      </ul>

      <h2>The Four DNA Revelations That Stop Wrong Choosing</h2>
      <ol>
        <li><strong>Social Energy Awareness</strong> – Pick partners whose energy complements yours.</li>
        <li><strong>Attraction Style Clarity</strong> – Choose based on what genuinely draws you.</li>
        <li><strong>Decision Filter Understanding</strong> – Match with people whose decision-making complements yours.</li>
        <li><strong>Relationship Pace Alignment</strong> – Align with partners whose timing feels natural.</li>
      </ol>

      <h2>The Moment Everything Changes</h2>
      <ul>
        <li><strong>The Aha:</strong> You haven’t been bad at choosing—you’ve been choosing for the wrong personality.</li>
        <li><strong>The Power Shift:</strong> Ask “Are we compatible?” instead of “Why don’t they like me?”</li>
        <li><strong>The Confidence Boost:</strong> Leverage what’s right about you.</li>
        <li><strong>The Standards Upgrade:</strong> Only choose people who can’t get enough of the real you.</li>
      </ul>

      <h2>The New Way: Choosing with DNA</h2>
      <p><strong>Know</strong> your patterns.<br>
      <strong>Target</strong> ideal matches.<br>
      <strong>Recognize</strong> fit quickly.<br>
      <strong>Trust</strong> informed instincts.<br>
      <strong>Break free</strong> from wrong patterns.</p>

      <p><strong>Your Dating DNA Reveals:</strong></p>
      <ul>
        <li>❌ Who to stop choosing: clashing personalities, draining energy patterns, stressful decision styles, anxiety-inducing paces.</li>
        <li>✅ Who to start choosing: complementary personalities, energizing partners, aligned thinkers, effortless rhythms.</li>
      </ul>

      <p><strong>The Bottom Line:</strong> Wrong choosing isn’t a flaw—it’s a knowledge gap. Knowing your Dating DNA turns blind hope into strategic, confident decisions.</p>
      <p><strong>The most empowering thing you can do?</strong> Stop choosing people who make you question your worth and start choosing people who make you remember it.</p>
      <p><strong>Ready to stop choosing wrong and start choosing powerfully?</strong></p>
    `
  },
  'dysfunctionships': {
    title: "Stop Having Dysfunctionships. Start Having Relationships.",
    subtitle: "Why you keep ending up in relationships that feel intense and meaningful but leave you emotionally exhausted and questioning your sanity.",
    content: `
      <h2>Introduction</h2>
      <p>You’ve read the books. You’ve been to therapy. You <strong>know</strong> what healthy relationships look like.</p>
      <p>So why do you keep ending up with the emotionally unavailable, the drama creators, the people who make you feel like you’re constantly “fighting for love”?</p>
      <p><strong>You’re not stupid. You’re not weak. You’re stuck in dysfunctionships.</strong></p>

      <h2>What is a Dysfunctionship?</h2>
      <p><strong>Definition:</strong> <strong>Dysfunctionship</strong> (noun): <em>A romantic connection that feels intense and meaningful but is actually built on trauma patterns, unhealed wounds, and incompatible personalities masquerading as “chemistry.”</em></p>

      <h3>The Dysfunctionship Checklist</h3>
      <ul>
        <li>Feels like “intense chemistry” but creates constant anxiety</li>
        <li>Requires you to constantly analyze, decode, or “figure them out”</li>
        <li>Makes you feel like you’re “fighting for love” or “proving your worth”</li>
        <li>Involves drama that you mistake for passion</li>
        <li>Leaves you feeling emotionally exhausted but “addicted”</li>
        <li>Has you explaining their behavior to friends constantly</li>
        <li>Makes you feel like you’re “almost there” but never quite secure</li>
      </ul>
      <p><strong>Sound familiar? You’re not in a relationship. You’re in a dysfunctionship.</strong></p>

      <h2>The Dysfunctionship Epidemic</h2>
      <h3>Why They Feel More “Real” Than Relationships</h3>
      <p>In a world where:</p>
      <ul>
        <li><strong>Trauma is normalized</strong> as “everyone has baggage”</li>
        <li><strong>Anxiety is romanticized</strong> as “butterflies” and “chemistry”</li>
        <li><strong>Drama is marketed</strong> as “passion” in movies and social media</li>
        <li><strong>Chaos is mistaken</strong> for excitement and connection</li>
      </ul>
      <p><strong>Dysfunctionships feel more authentic than actual relationships.</strong></p>
      <p><strong>The Modern Dating Paradox:</strong></p>
      <ul>
        <li><strong>Healthy</strong> feels boring</li>
        <li><strong>Stable</strong> feels fake</li>
        <li><strong>Consistent</strong> feels suspicious</li>
        <li><strong>Drama</strong> feels authentic</li>
      </ul>
      <p><strong>Result:</strong> People are addicted to dysfunctionships and bored by relationships.</p>

      <h2>The Anatomy of a Dysfunctionship</h2>
      <h3>The Dysfunctionship Cycle</h3>
      <p><strong>Phase 1: The Trauma Bond Hook</strong></p>
      <ul>
        <li>Intense “chemistry” (actually anxiety response)</li>
        <li>Feels “different” and “special” (actually familiar dysfunction)</li>
        <li>Immediate intensity (trauma recognition, not love)</li>
      </ul>
      <p><strong>Phase 2: The Chaos Dance</strong></p>
      <ul>
        <li>Push–pull dynamics that feel “passionate”</li>
        <li>Constant uncertainty that feels “exciting”</li>
        <li>Problems that bring you “closer” together</li>
      </ul>
      <p><strong>Phase 3: The Addiction Maintenance</strong></p>
      <ul>
        <li>Intermittent reinforcement keeps you hooked</li>
        <li>Brief moments of connection feel “magical”</li>
        <li>You become addicted to the relief, not the person</li>
      </ul>
      <p><strong>Phase 4: The Exhaustion Explosion</strong></p>
      <ul>
        <li>Emotional burnout from constant drama</li>
        <li>Resentment builds on both sides</li>
        <li>The “chemistry” reveals itself as toxicity</li>
      </ul>
      <p><strong>Phase 5: The Repeat Pattern</strong></p>
      <ul>
        <li>Breakup feels devastating (withdrawal from addiction)</li>
        <li>You miss the “intensity” and “connection”</li>
        <li>Seek the same pattern with the next person</li>
      </ul>

      <h2>Common Dysfunctionship Types</h2>
      <h3>The Anxious–Avoidant Dysfunctionship</h3>
      <ul>
        <li><strong>The Dynamic:</strong> One person chases, the other runs</li>
        <li><strong>Why it feels “passionate”:</strong> The intermittent reinforcement creates addiction</li>
        <li><strong>The DNA reality:</strong> These personalities are fundamentally incompatible</li>
        <li><strong>The fix:</strong> Find someone whose attachment style complements, not triggers, yours</li>
      </ul>
      <h3>The Fixer–Project Dysfunctionship</h3>
      <ul>
        <li><strong>The Dynamic:</strong> One person tries to heal/change the other</li>
        <li><strong>Why it feels “meaningful”:</strong> Gives purpose and creates trauma bond</li>
        <li><strong>The DNA reality:</strong> You’re choosing based on wounds, not compatibility</li>
        <li><strong>The fix:</strong> Find someone who appreciates your care without exploiting it</li>
      </ul>
      <h3>The Drama‑Creator Dysfunctionship</h3>
      <ul>
        <li><strong>The Dynamic:</strong> Constant conflict followed by passionate makeup</li>
        <li><strong>Why it feels “intense”:</strong> Your nervous system confuses chaos with connection</li>
        <li><strong>The DNA reality:</strong> You’re addicted to stress hormones, not the person</li>
        <li><strong>The fix:</strong> Learn what healthy passion feels like for your personality type</li>
      </ul>
      <h3>The Unavailable–Pursuer Dysfunctionship</h3>
      <ul>
        <li><strong>The Dynamic:</strong> One person always “almost ready” for commitment</li>
        <li><strong>Why it feels “worth fighting for”:</strong> Scarcity creates false value</li>
        <li><strong>The DNA reality:</strong> You’re choosing someone who doesn’t want what you want</li>
        <li><strong>The fix:</strong> Find someone whose relationship pace naturally aligns with yours</li>
      </ul>

      <h2>Why Your Dating DNA Breaks the Dysfunctionship Cycle</h2>
      <p><strong>Traditional advice says:</strong> “Work on yourself first,” “Heal your trauma,” “Learn to love yourself,” “Choose better.”</p>
      <p><strong>The problem:</strong> You can be totally healed and self‑aware and <strong>still</strong> be attracted to dysfunctionships if you don’t know what healthy compatibility looks like <strong>for you</strong>.</p>

      <h3>Your Dating DNA Reveals</h3>
      <p><strong>What Real Chemistry Feels Like for Your Type</strong><br>
      Not anxiety disguised as attraction, not trauma patterns disguised as connection, but genuine personality compatibility that energizes rather than drains.</p>
      <p><strong>Your Authentic Compatibility Patterns</strong></p>
      <ul>
        <li><strong>Social Energy:</strong> People whose energy naturally flows with yours</li>
        <li><strong>Attraction Style:</strong> What should genuinely draw you (not trauma triggers)</li>
        <li><strong>Decision Filter:</strong> Communication styles that feel natural, not stressful</li>
        <li><strong>Relationship Pace:</strong> Timing that feels organic, not forced</li>
      </ul>
      <p><strong>Red Flags Specific to Your Personality</strong><br>
      What dysfunction looks like when targeting <strong>your</strong> type, how manipulators exploit <strong>your</strong> specific traits, warning signs unique to <strong>your</strong> compatibility needs.</p>

      <h2>Call to Action</h2>
      <p><strong>Ready to break free from dysfunctionships?</strong> Discover your Dating DNA and learn what healthy attraction should feel like for <strong>your</strong> personality type.</p>
      <p><strong>Take the Dating DNA Assessment — $49</strong><br>
      30‑day money‑back guarantee • Instant results • Break the cycle today</p>
    `
  }
};

function ArticlePage() {
  const params = useParams();
  const articleKey = params.articleId || params.id;
  const article = articleKey ? articles[articleKey] : undefined;

  if (!article) {
    return (
      <ArticleContainer>
        <ArticleContent>
          <BackLink to="/education">Back to Education Hub</BackLink>
          <h1>Article Not Found</h1>
          <p>The article you're looking for doesn't exist.</p>
        </ArticleContent>
      </ArticleContainer>
    );
  }

  return (
    <ArticleContainer>
      <ArticleContent>
        <Helmet>
          <title>{article.title} | My Dating DNA</title>
          <meta name="description" content={article.subtitle} />
          <meta property="og:type" content="article" />
          <meta property="og:title" content={`${article.title} | My Dating DNA™`} />
          <meta property="og:description" content={article.subtitle} />
          <meta property="og:url" content={`https://www.mydatingdna.com/education/${articleKey}`} />
          <meta property="og:image" content="https://www.mydatingdna.com/Grace%20AI.png" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={article.title} />
          <meta name="twitter:description" content={article.subtitle} />
          <meta name="twitter:image" content="https://www.mydatingdna.com/Grace%20AI.png" />
        </Helmet>
        <BackLink to="/education">Back to Education Hub</BackLink>
        
        <ArticleHeader>
          <ArticleTitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {article.title}
          </ArticleTitle>
          <ArticleSubtitle
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {article.subtitle}
          </ArticleSubtitle>
        </ArticleHeader>

        <ArticleBody
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ textAlign: 'center' }}
        >
          <CTAButton
            as={Link}
            to="/assessment"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discover Your Dating DNA
          </CTAButton>
        </motion.div>
      </ArticleContent>
    </ArticleContainer>
  );
}

export default ArticlePage; 