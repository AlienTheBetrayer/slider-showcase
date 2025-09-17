import './Button.css';

interface Props {
    children?: React.ReactNode;
    className?: string;
    [key: string]: any;
}

export const Button = ({ children, className, ...rest }: Props) => {
    return (
        <button className={`button ${className}`} {...rest}>
            { children }
        </button>
    )
}