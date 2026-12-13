const caption =
	"Context preparation leads to an inference request. That request either calls a tool or ends as a model answer. The tool call points back to the inference request."

function Node({ children, accent = false }: { children: string; accent?: boolean }) {
	return (
		<div
			className={`flex h-12 items-center justify-center whitespace-nowrap rounded-xl border bg-white px-2.5 text-center text-[15px] font-medium tracking-tight sm:px-3 ${
				accent ? "border-accent" : "border-line"
			}`}
		>
			{children}
		</div>
	)
}

function HArrow({ left = false, accent = false }: { left?: boolean; accent?: boolean }) {
	const stroke = accent ? "#ff5a1f" : "#111113"
	const head = (
		<svg viewBox="0 0 8 12" className="h-3 w-2 shrink-0">
			<path
				d={left ? "M6.75 1.25 L1.5 6 L6.75 10.75" : "M1.25 1.25 L6.5 6 L1.25 10.75"}
				fill="none"
				stroke={stroke}
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
	return (
		<div className="flex w-full items-center" aria-hidden>
			{left ? head : null}
			<span className={`h-px flex-1 ${accent ? "bg-accent" : "bg-foreground"}`} />
			{left ? null : head}
		</div>
	)
}

function VArrow({ up = false, accent = false }: { up?: boolean; accent?: boolean }) {
	const stroke = accent ? "#ff5a1f" : "#111113"
	return (
		<div className="flex h-full flex-col items-center" aria-hidden>
			{up ? (
				<svg viewBox="0 0 12 8" className="h-2 w-3 shrink-0">
					<path
						d="M1.25 6.75 L6 1.5 L10.75 6.75"
						fill="none"
						stroke={stroke}
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			) : null}
			<span className={`w-px flex-1 ${accent ? "bg-accent" : "bg-foreground"}`} />
			{up ? null : (
				<svg viewBox="0 0 12 8" className="h-2 w-3 shrink-0">
					<path
						d="M1.25 1.25 L6 6.5 L10.75 1.25"
						fill="none"
						stroke={stroke}
						strokeWidth="1.5"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</div>
	)
}

function Flow() {
	return (
		<>
			<Node>Context Preparation</Node>
			<HArrow />
			<Node accent>Inference Request</Node>
			<HArrow />
			<Node>Model Answered</Node>
			<div className="col-start-3 flex h-16 justify-center gap-8">
				<VArrow />
				<VArrow up accent />
			</div>
			<div className="col-start-3">
				<Node accent>Tool Call</Node>
			</div>
		</>
	)
}

export function AgentLoopDiagram() {
	return (
		<figure className="my-10" aria-label={caption}>
			<div className="mx-auto grid w-fit grid-cols-[auto_2.5rem_auto] items-center sm:hidden">
				<Node>Context Preparation</Node>
				<div className="col-start-1 flex h-10 justify-center">
					<VArrow />
				</div>
				<div className="col-start-1">
					<Node accent>Inference Request</Node>
				</div>
				<div className="flex flex-col gap-2">
					<HArrow />
					<HArrow left accent />
				</div>
				<Node accent>Tool Call</Node>
				<div className="col-start-1 flex h-10 justify-center">
					<VArrow />
				</div>
				<div className="col-start-1">
					<Node>Model Answered</Node>
				</div>
			</div>

			<div className="hidden w-full grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)_2.75rem_minmax(0,1fr)] sm:grid">
				<Flow />
			</div>
		</figure>
	)
}
