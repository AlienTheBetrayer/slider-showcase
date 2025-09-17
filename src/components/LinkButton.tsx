import { Link } from 'react-router-dom';
import './LinkButton.css';
import './Button.css';

interface Props {
    to: string;
    children?: React.ReactNode;
    className?: string;
}

export const LinkButton = ({ to, children, className, ...rest }: Props) => {
    return (
        <Link to={to} className={`button link-button ${className}`} {...rest}>
            { children }
        </Link>
    )
}