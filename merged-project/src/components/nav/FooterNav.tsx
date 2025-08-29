import { Link } from 'react-router-dom';

export default function FooterNav() {
	 return (
		 <footer className="border-t border-[var(--border)] mt-12">
			 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-4 text-sm text-[var(--muted)]">
				 <div className="space-y-3">
					 <img src="/logo.svg" alt="My Dating DNA™" width={120} height={24} />
				 </div>
				 <div>
					 <p className="font-medium text-[var(--text)] mb-2">Platform</p>
					 <ul className="space-y-1">
						 <li><Link className="underline" to="/">Home</Link></li>
						 <li><Link className="underline" to="/preview">Take the Assessment</Link></li>
					 </ul>
				 </div>
				 <div>
					 <p className="font-medium text-[var(--text)] mb-2">Learn</p>
					 <ul className="space-y-1">
						 <li><Link className="underline" to="/learn">Education Hub</Link></li>
						 <li><Link className="underline" to="/learn/types">DNA Types</Link></li>
						 <li><Link className="underline" to="/learn/articles">Articles</Link></li>
					 </ul>
				 </div>
				 <div>
					 <p className="font-medium text-[var(--text)] mb-2">Support & Policies</p>
					 <ul className="space-y-1">
						 <li><Link className="underline" to="/help">Help</Link></li>
						 <li><Link className="underline" to="/faq">FAQ</Link></li>
						 <li><Link className="underline" to="/contact">Contact</Link></li>
						 <li><Link className="underline" to="/privacy">Privacy</Link></li>
						 <li><Link className="underline" to="/terms">Terms</Link></li>
						 <li><Link className="underline" to="/cookies">Cookies</Link></li>
						 <li><Link className="underline" to="/accessibility">Accessibility</Link></li>
					 </ul>
				 </div>
			 </div>
		 </footer>
	 );
}


