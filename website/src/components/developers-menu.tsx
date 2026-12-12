"use client"

import { docsUrl } from "@/lib/site"
import { NavMenu } from "./nav-menu"

const items = [
	{ label: "Docs", description: "Integrate Hronika into your product", href: docsUrl, external: true },
	{
		label: "API Reference",
		description: "A set of APIs to integrate agent checkpoints",
		href: `${docsUrl}/api-reference`,
		external: true,
	},
]

export function DevelopersMenu() {
	return <NavMenu label="Developers" items={items} />
}
