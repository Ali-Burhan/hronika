const caption =
	"Originator (Loop) creates a Memento (Checkpoint). Caretaker (Hronika) contains those checkpoints, and can undo, redo, and read one back."

function ClassBox({
	title,
	members,
	accent = false,
}: {
	title: string
	members: { text: string; indent?: boolean }[]
	accent?: boolean
}) {
	return (
		<div className={`overflow-hidden rounded-xl border bg-white ${accent ? "border-accent" : "border-line"}`}>
			<div className="border-b border-line px-3 py-2.5 text-center text-[13px] font-medium tracking-tight sm:text-[15px]">
				{title}
			</div>
			<ul className="space-y-0.5 px-3 py-2.5 font-mono text-[11px] leading-5 sm:px-4 sm:text-[12px]">
				{members.map((member) => (
					<li key={member.text} className={member.indent ? "pl-3 text-muted" : undefined}>
						{member.text}
					</li>
				))}
			</ul>
		</div>
	)
}

function Chevron() {
	return (
		<svg viewBox="0 0 12 8" className="h-2 w-3 shrink-0" aria-hidden>
			<path
				d="M1.25 1.25 L6 6.5 L10.75 1.25"
				fill="none"
				stroke="#111113"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

function Diamond() {
	return (
		<svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0" aria-hidden>
			<path d="M6 1.25 L10.75 6 L6 10.75 L1.25 6 Z" fill="#ffffff" stroke="#111113" strokeWidth="1.2" />
		</svg>
	)
}

function Relation({ label, dashed = false, diamond = false }: { label: string; dashed?: boolean; diamond?: boolean }) {
	return (
		<div className="flex h-14 items-center justify-center gap-2" aria-hidden>
			<div className="flex h-full flex-col items-center">
				{diamond ? <Diamond /> : <span className="h-2.5" />}
				<span className={`w-px flex-1 ${dashed ? "border-l border-dashed border-foreground" : "bg-foreground"}`} />
				<Chevron />
			</div>
			<span className="font-mono text-[11px] text-muted">{label}</span>
		</div>
	)
}

export function MementoDiagram() {
	return (
		<figure className="mt-6" aria-label={caption}>
			<div className="grid grid-cols-2 items-end gap-x-4 sm:gap-x-8">
				<ClassBox
					title="Originator (Loop)"
					members={[{ text: "+ createCheckpoint()" }, { text: "+ restore(checkpoint)" }]}
				/>
				<ClassBox
					title="Caretaker (Hronika)"
					members={[
						{ text: "− checkpoints" },
						{ text: "− cursor" },
						{ text: "+ append(checkpoint)" },
						{ text: "+ undo()" },
						{ text: "+ redo()" },
						{ text: "+ getCheckpoint()" },
					]}
				/>
				<Relation label="creates" dashed />
				<Relation label="contains" diamond />
				<div className="col-span-2">
					<ClassBox
						title="Memento (Checkpoint)"
						accent
						members={[
							{ text: "+ id" },
							{ text: "+ type" },
							{ text: "inference_request | tool_call_request", indent: true },
							{ text: "inference_result | tool_call_result", indent: true },
							{ text: "+ parameters | result" },
						]}
					/>
				</div>
			</div>
		</figure>
	)
}
