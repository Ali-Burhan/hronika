const caption =
	"Agent state is a stack of layers: shared context, browser state, filesystem, and the agent loop. The agent loop is the layer Hronika starts with."

const layers = [
	{ label: "Shared Context", version: "v0.1.0" },
	{ label: "Browser State", version: "v0.1.1" },
	{ label: "Filesystem", version: "v0.1.2" },
	{ label: "Agent Loop", version: "v0.2.0", accent: true },
]

const step = 16
const height = 72
const overlap = 20

export function StateLayersDiagram() {
	return (
		<figure className="my-10 max-w-3xl" aria-label={caption}>
			<div className="mx-auto w-full max-w-md">
				{layers.map((layer, index) => {
					const front = index === layers.length - 1
					return (
						<div
							key={layer.label}
							className={`relative rounded-xl border bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_10px_24px_-16px_rgba(0,0,0,0.22)] ${
								front ? "border-accent" : "border-line"
							}`}
							style={{
								height,
								width: `calc(100% - ${step * (layers.length - 1)}px)`,
								marginTop: index === 0 ? 0 : -overlap,
								transform: `translateX(${(layers.length - 1 - index) * step}px)`,
								zIndex: index,
							}}
						>
							<div
								className="flex items-center justify-between gap-3 px-5"
								style={{ height: front ? height : height - overlap }}
							>
								<span className="text-[15px] font-medium tracking-tight">{layer.label}</span>
								<span
									className={`font-mono text-[11px] tabular-nums ${front ? "text-accent" : "text-muted"}`}
								>
									{layer.version}
								</span>
							</div>
						</div>
					)
				})}
			</div>
		</figure>
	)
}
