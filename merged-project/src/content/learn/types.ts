export type DnaType = {
	 code: string;
	 name: string;
	 summary: string;
	 strengths: string[];
	 challenges: string[];
	 insights: string[];
};

export const TYPES: DnaType[] = Array.from({ length: 16 }).map((_, i) => ({
	 code: `T${i+1}`,
	 name: `Type ${i+1}`,
	 summary: '',
	 strengths: [],
	 challenges: [],
	 insights: [],
}));


