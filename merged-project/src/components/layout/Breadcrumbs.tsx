import { Link } from 'react-router-dom';

type Crumb = { label: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
	 return (
		 <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)] mb-4">
			 <ol className="flex flex-wrap items-center gap-2">
				 {items.map((c, i) => (
					 <li key={i} className="flex items-center gap-2">
						 {c.href ? <Link className="underline" to={c.href}>{c.label}</Link> : <span>{c.label}</span>}
						 {i < items.length - 1 && <span aria-hidden> / </span>}
					 </li>
				 ))}
			 </ol>
		 </nav>
	 );
}


