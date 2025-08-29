// Removed Next.js Image import
import PageContainer from './PageContainer';

export default function BrandHeader({ title, subtitle }: { title: string; subtitle?: string }) {
	 return (
		 <header className="relative w-full overflow-hidden border-b border-[var(--border)] mb-6">
			 <div className="absolute inset-0">
				 <img src="/header.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
				 <div className="absolute inset-0 bg-black/40" aria-hidden />
			 </div>
			 <PageContainer>
				 <div className="relative py-10 md:py-14">
					 <h1 className="text-display text-white mb-2">{title}</h1>
					 {subtitle && <p className="text-white/80 max-w-2xl">{subtitle}</p>}
				 </div>
			 </PageContainer>
		 </header>
	 );
}


