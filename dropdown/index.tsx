import { ReactNode, useRef, useState } from 'react';
import clsx from 'clsx';
import './style.scss';
import Popover, { getPopoverPosition } from '../popover';

type Align = 'left' | 'right' | 'centre';
type Valign = 'top' | 'bottom';

type ToggleEvent = Event | React.MouseEvent | React.KeyboardEvent;

type DropdownProps = {
	/** Element wrapping the toggle. Use 'span' inside running text so copying it adds no line breaks */
	as?: 'div' | 'span';
	className?: string;
	align?: Align;
	valign?: Valign;
	hasArrow?: boolean;
	disabled?: boolean;
	matchMinimum?: boolean;
	onClose?: () => void;
	renderContent: ( toggle: () => void ) => ReactNode;
	renderToggle: ( isShowing: boolean, toggle: ( ev?: ToggleEvent ) => void ) => ReactNode;
};

function Dropdown( props: DropdownProps ) {
	const {
		renderContent,
		as: Wrapper = 'div',
		className,
		renderToggle,
		align = 'left',
		valign = 'bottom',
		hasArrow = false,
		matchMinimum = false,
		disabled = false,
		onClose,
	} = props;
	const [ isShowing, setShowing ] = useState( false );
	const [ togglePosition, setTogglePosition ] = useState< ReturnType< typeof getPopoverPosition > | null >( null );
	const toggleRef = useRef< HTMLElement | null >( null );

	const toggleDropdown = ( ev?: ToggleEvent ) => {
		if ( ! toggleRef.current ) {
			return;
		}

		const position = getPopoverPosition( toggleRef.current, valign );

		ev?.stopPropagation();

		if ( ! disabled ) {
			setTogglePosition( position );
			setShowing( ! isShowing );
		}
	};

	function close() {
		setShowing( false );

		onClose?.();
	}

	return (
		<>
			<Wrapper
				className={ clsx( 'wpl-popover__toggle', className, disabled && 'wpl-popover__toggle__disabled' ) }
				ref={ ( element: HTMLElement | null ) => {
					toggleRef.current = element;
				} }
			>
				{ renderToggle( isShowing, toggleDropdown ) }
			</Wrapper>

			{ isShowing && togglePosition && (
				<Popover
					align={ align }
					valign={ valign }
					hasArrow={ hasArrow }
					{ ...( className !== undefined ? { className } : {} ) }
					onClose={ close }
					popoverPosition={ togglePosition }
					{ ...( matchMinimum && togglePosition.width
						? { style: { minWidth: `${ togglePosition.width }px` } }
						: {} ) }
				>
					{ renderContent( () => setShowing( false ) ) }
				</Popover>
			) }
		</>
	);
}

export default Dropdown;
