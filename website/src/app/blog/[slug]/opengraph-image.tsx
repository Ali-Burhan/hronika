import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getPost } from "@/lib/posts"

export const alt = "State Recovery in AI Agents"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const layers = [
	{ label: "Shared Context", version: "v0.1.0", accent: false },
	{ label: "Browser State", version: "v0.1.1", accent: false },
	{ label: "Filesystem", version: "v0.1.2", accent: false },
	{ label: "Agent Loop", version: "v0.2.0", accent: true },
]

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params
	const post = getPost(slug)
	const title = post?.title ?? "hronika"
	const words = title.split(" ")
	const last = words.pop()
	const lead = words.join(" ")
	const description = post?.summary ?? "Version control for AI agents."
	const geist = await readFile(join(process.cwd(), "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"))
	const step = 22
	const cardWidth = 420

	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between",
					background: "#ffffff",
					color: "#111113",
					fontFamily: "Geist",
					padding: "72px 76px",
				}}
			>
				<div style={{ display: "flex", flexDirection: "column", width: 520 }}>
					<div style={{ display: "flex", fontSize: 22, letterSpacing: "0.14em", color: "#6b6b72" }}>HRONIKA</div>
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							marginTop: 28,
							fontSize: 62,
							lineHeight: 1.05,
							letterSpacing: "-0.035em",
						}}
					>
						<div style={{ display: "flex" }}>{lead}</div>
						<div style={{ display: "flex" }}>
							{last}
							<span style={{ color: "#ff5a1f" }}>.</span>
						</div>
					</div>
					<div style={{ display: "flex", marginTop: 28, fontSize: 24, lineHeight: 1.4, color: "#6b6b72" }}>
						{description}
					</div>
				</div>
				<div style={{ display: "flex", flexDirection: "column", width: cardWidth + step * (layers.length - 1) }}>
					{layers.map((layer, index) => (
						<div
							key={layer.label}
							style={{
								display: "flex",
								alignItems: "center",
								justifyContent: "space-between",
								width: cardWidth,
								height: 84,
								marginTop: index === 0 ? 0 : -16,
								marginLeft: (layers.length - 1 - index) * step,
								background: "#ffffff",
								border: `2px solid ${layer.accent ? "#ff5a1f" : "#e7e7ea"}`,
								borderRadius: 16,
								padding: "0 24px",
								fontSize: 24,
							}}
						>
							<span>{layer.label}</span>
							<span style={{ color: layer.accent ? "#ff5a1f" : "#6b6b72", fontSize: 18 }}>{layer.version}</span>
						</div>
					))}
				</div>
			</div>
		),
		{
			...size,
			fonts: [{ name: "Geist", data: geist, weight: 400, style: "normal" }],
		},
	)
}
