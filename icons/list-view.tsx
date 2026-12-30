function ListViewIcon() {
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
			{/* Three rows with icons and longer lines - detailed view */ }
			<rect x="3" y="5" width="3" height="3" strokeWidth={ 1.5 } />
			<line x1="8" y1="6.5" x2="21" y2="6.5" strokeLinecap="round" />
			<rect x="3" y="10.5" width="3" height="3" strokeWidth={ 1.5 } />
			<line x1="8" y1="12" x2="21" y2="12" strokeLinecap="round" />
			<rect x="3" y="16" width="3" height="3" strokeWidth={ 1.5 } />
			<line x1="8" y1="17.5" x2="21" y2="17.5" strokeLinecap="round" />
		</svg>
	);
}

export default ListViewIcon;
