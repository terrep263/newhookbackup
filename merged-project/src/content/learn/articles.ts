export type LearnArticle = {
	 slug: string;
	 title: string;
	 intro: string;
	 sections: { heading: string; body: string }[];
	 tags?: string[];
	 actions?: string[];
	 seo?: { title?: string; description?: string };
};

// NOTE: Populate from education_hub_pages document.
// For now, scaffold slugs and structure; insert exact copy later.
export const ARTICLES: LearnArticle[] = [
	 {
		 slug: 'dating-marketplace-problem',
		 title: 'The Dating Marketplace Problem',
		 intro: '',
		 sections: [],
		 tags: ['Compatibility','Decision-Making'],
	 },
	 {
		 slug: 'dating-dna-ultimate-empowerment',
		 title: 'My Dating DNA™: The Ultimate Empowerment',
		 intro: '',
		 sections: [],
		 tags: ['Empowerment'],
	 },
	 { slug: 'stop-choosing-wrong', title: 'Stop Choosing Wrong', intro: '', sections: [], tags: ['Decision-Making'] },
	 { slug: 'breaking-free-informed-trauma', title: 'Breaking Free from Informed Trauma', intro: '', sections: [], tags: ['Trauma'] },
	 { slug: 'breaking-free-dysfunctionships', title: 'Breaking Free from Dysfunctionships', intro: '', sections: [], tags: ['Trauma'] },
	 { slug: 'compatibility-guide', title: 'Compatibility Guide', intro: '', sections: [], tags: ['Compatibility'] },
	 { slug: 'science-of-compatibility', title: 'The Science of Compatibility', intro: '', sections: [], tags: ['Compatibility','Science'] },
	 { slug: 'healthy-attraction-vs-trauma-bonding', title: 'Healthy Attraction vs Trauma Bonding', intro: '', sections: [], tags: ['Attraction','Trauma'] },
];


