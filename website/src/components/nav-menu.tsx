"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

export type NavItem = {
	label: string
	description: string
	href: string
	external?: boolean
}

export function NavMenu({ label, items }: { label: string; items: NavItem[] }) {
	const [open, setOpen] = useState(false)
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (!open) return
		const onClick = (e: MouseEvent) => {
			if (!ref.current?.contains(e.target as Node)) setOpen(false)
		}
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
		document.addEventListener("mousedown", onClick)
		document.addEventListener("keydown", onKey)
		return () => {
			document.removeEventListener("mousedown", onClick)
			document.removeEventListener("keydown", onKey)
		}
	}, [open])

	return (
		<div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
			<button
				type="button"
				aria-expanded={open}
				aria-haspopup="menu"
				onClick={() => setOpen((v) => !v)}
				className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-foreground/80 transition-colors hover:text-foreground"
			>
				{label}
				<svg
					width="12"
					height="12"
					viewBox="0 0 12 12"
					aria-hidden
					className={`transition-transform ${open ? "rotate-180" : ""}`}
				>
					<path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
				</svg>
			</button>

			{open && (
				<div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2">
					<div role="menu" className="rounded-xl border border-line bg-white p-1.5 shadow-lg shadow-black/5">
						{items.map((item) => {
							const className =
								"group flex items-start justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-black/[0.04]"
							const body = (
								<>
									<span>
										<span className="block text-sm font-medium">{item.label}</span>
										<span className="block text-xs text-muted">{item.description}</span>
									</span>
									{item.external && (
										<span aria-hidden className="mt-0.5 text-xs text-muted group-hover:text-accent">
											↗
										</span>
									)}
								</>
							)
							return item.external ? (
								<a
									key={item.label}
									role="menuitem"
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									onClick={() => setOpen(false)}
									className={className}
								>
									{body}
								</a>
							) : (
								<Link key={item.label} role="menuitem" href={item.href} onClick={() => setOpen(false)} className={className}>
									{body}
								</Link>
							)
						})}
					</div>
				</div>
			)}
		</div>
	)
}
