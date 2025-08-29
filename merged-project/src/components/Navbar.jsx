import { Link } from 'react-router-dom';
import { DNANav, DNALogo, DNANavLinks, DNAButton } from './DatingDNAComponents';

function Navbar({ trialStatus = { isTrial: false, ended: false, day: 0 }, subscribed = false }) {
  return (
    <DNANav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <DNALogo>
              <img src="/logo.png" alt="Dating DNA™" className="logo block w-full h-auto object-contain transition-all duration-300 group-hover:scale-105" />
            </DNALogo>
          </div>
          
          <div className="flex items-center space-x-4">
            {trialStatus?.isTrial && !trialStatus?.ended && (
              <Link to="/trial" className="dna-nav-link">
                Trial (Day {trialStatus.day + 1})
              </Link>
            )}
            
            {subscribed && (
              <Link to="/premium" className="dna-nav-link">
                Premium
              </Link>
            )}
            
            <Link to="/education" className="dna-nav-link">
              Education
            </Link>
            
            <Link to="/grace" className="dna-nav-link">
              Grace AI Coach
            </Link>
            
            {trialStatus?.isTrial && trialStatus?.ended && !subscribed && (
              <DNAButton as={Link} to="/subscribe" variant="primary" size="small">
                Subscribe
              </DNAButton>
            )}
          </div>
        </div>
      </div>
    </DNANav>
  );
}

export default Navbar;
