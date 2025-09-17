import React from 'react';
import './Questions.css';

interface Props {
    children?: React.ReactNode;
}

export const Questions = ({ children }: Props) => {
    return (
        <div className='questions'>
            { children }
        </div>
    )
}