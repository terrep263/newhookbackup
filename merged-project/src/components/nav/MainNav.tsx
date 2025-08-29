import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function MainNav() {
	 const [open, setOpen] = useState(false);
	 return (
		 <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-[var(--border)]">
			 <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between" aria-label="Primary">
				 <Link to="/" className="flex items-center gap-2">
					 <img src="/logo.svg" alt="My Dating DNA™" width={140} height={28} onError={(e)=>{ (e.target as any).src='/logo.png'; }} />
				 </Link>
				 <div className="hidden md:flex items-center gap-6">
					 <Link className="underline" to="/learn/types">DNA Types</Link>
					 <div className="relative">
						 <button className="underline" aria-expanded={open} aria-controls="edu-menu" onClick={()=>setOpen(v=>!v)}>Education</button>
						 {open && (
							 <div id="edu-menu" role="menu" className="absolute right-0 mt-2 panel p-3 space-y-2">
								 <Link className="block underline" to="/learn/strands" role="menuitem">Strands</Link>
								 <Link className="block underline" to="/learn/articles" role="menuitem">Articles</Link>
							 </div>
						 )}
					 </div>
					 <Link className="underline" to="/help">Help</Link>
				 </div>
				 <button className="md:hidden btn-base px-3 h-10" aria-expanded={open} aria-controls="m-menu" onClick={()=>setOpen(v=>!v)}>Menu</button>
			 </nav>
			 {open && (
				 <div id="m-menu" className="md:hidden border-t border-[var(--border)]">
					 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2">
						 <Link className="block underline" to="/learn/types" onClick={()=>setOpen(false)}>DNA Types</Link>
						 <Link className="block underline" to="/learn/strands" onClick={()=>setOpen(false)}>Strands</Link>
						 <Link className="block underline" to="/learn/articles" onClick={()=>setOpen(false)}>Articles</Link>
						 <Link className="block underline" to="/help" onClick={()=>setOpen(false)}>Help</Link>
					 </div>
				 </div>
			 )}
		 </header>
	 );
}


