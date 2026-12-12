export type Post = {
	slug: string
	date: string
	title: string
	summary: string
}

export const posts: Post[] = [
	{
		slug: "state-recovery-in-ai-agents",
		date: "December 12",
		title: "State Recovery in AI Agents",
		summary:
			"When an agent goes the wrong way, the first state worth recovering is the loop itself, so you can step back and continue.",
	},
]

export function getPost(slug: string) {
	return posts.find((post) => post.slug === slug)
}
