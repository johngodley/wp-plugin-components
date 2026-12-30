import clsx from 'clsx';
import ListViewIcon from '../icons/list-view';
import CompactViewIcon from '../icons/compact-view';
import './style.scss';

interface ViewToggleProps {
	value: 'standard' | 'compact';
	onChange: ( value: 'standard' | 'compact' ) => void;
	disabled?: boolean;
}

function ViewToggle( { value, onChange, disabled = false }: ViewToggleProps ) {
	return (
		<div className="wpl-view-toggle" role="group" aria-label="View mode">
			<button
				type="button"
				className={ clsx( 'wpl-view-toggle__button', {
					'wpl-view-toggle__button--active': value === 'standard',
				} ) }
				onClick={ () => onChange( 'standard' ) }
				disabled={ disabled }
				aria-label="Standard view"
				aria-pressed={ value === 'standard' }
			>
				<ListViewIcon />
			</button>
			<button
				type="button"
				className={ clsx( 'wpl-view-toggle__button', {
					'wpl-view-toggle__button--active': value === 'compact',
				} ) }
				onClick={ () => onChange( 'compact' ) }
				disabled={ disabled }
				aria-label="Compact view"
				aria-pressed={ value === 'compact' }
			>
				<CompactViewIcon />
			</button>
		</div>
	);
}

export default ViewToggle;
