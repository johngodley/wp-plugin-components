function CompactViewIcon() {
	return (
		<svg
			height="20"
			width="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth={ 1.5 }
			aria-hidden="true"
			focusable="false"
		>
			{/* Four tightly-spaced horizontal lines - compact view */ }
			<line x1="3" y1="5" x2="21" y2="5" strokeLinecap="round" />
			<line x1="3" y1="9" x2="21" y2="9" strokeLinecap="round" />
			<line x1="3" y1="13" x2="21" y2="13" strokeLinecap="round" />
			<line x1="3" y1="17" x2="21" y2="17" strokeLinecap="round" />
		</svg>
	);
}

export default CompactViewIcon;
