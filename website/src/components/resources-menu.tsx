"use client"

import { NavMenu } from "./nav-menu"

const items = [
	{ label: "Weekly Digest", description: "What shipped, and what is coming next", href: "/digest" },
	{ label: "Blog", description: "Writing on agents, state, and Hronika", href: "/blog" },
]

export function ResourcesMenu() {
	return <NavMenu label="Resources" items={items} />
}
