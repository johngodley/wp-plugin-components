/**
 * Three vertical dots
 */
type DotMenuIconProps = {
	isOpen?: boolean;
};

function DotMenuIcon( { isOpen = false }: DotMenuIconProps ) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			width="24"
			height="24"
			role="img"
			aria-hidden="true"
			focusable="false"
		>
			<path d="M13 19h-2v-2h2v2zm0-6h-2v-2h2v2zm0-6h-2V5h2v2z" />
		</svg>
	);
}

export default DotMenuIcon;
