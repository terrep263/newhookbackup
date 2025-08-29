import type { NextApiRequest, NextApiResponse } from 'next';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { put } from '@vercel/blob';
import { fetchResults } from '@/lib/results';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
	 const { id } = req.query as { id: string };
	 if (req.method !== 'POST') return res.status(405).end();
	 const record = await fetchResults(id);
	 if (!record?.premium) return res.status(403).json({ error: 'premium required' });
	 const doc = await PDFDocument.create();
	 const page = doc.addPage([612, 792]);
	 const font = await doc.embedFont(StandardFonts.Helvetica);
	 const { width, height } = page.getSize();
	 const title = `Dating DNA Workbook — ${record.typeCode}`;
	 page.drawText(title, { x: 50, y: height - 80, size: 20, font, color: rgb(0,0,0) });
	 let y = height - 120;
	 for (const sec of record.ai.premium?.pdfWorkbookContent.sections ?? []) {
		 page.drawText(sec.title, { x: 50, y, size: 16, font }); y -= 24;
		 for (const line of sec.body) { page.drawText(`• ${line}`, { x: 60, y, size: 12, font }); y -= 16; if (y < 80) break; }
		 if (y < 80) break;
	 }
	 const bytes = await doc.save();
	 const filename = `mdd-workbook-${id}.pdf`;
	 const { url } = await put(filename, new Blob([bytes], { type: 'application/pdf' }), { access: 'public', token: process.env.BLOB_READ_WRITE_TOKEN });
	 return res.status(200).json({ url });
}


