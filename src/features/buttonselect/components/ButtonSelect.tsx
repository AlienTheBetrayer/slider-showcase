import React, { useState } from 'react';
import './ButtonSelect.css';
import { Button } from '../../../components/Button';

interface Props {
    titles: string[];
    appliedClassName?: string;
    onSelect?: (id: number) => void;
}

export const ButtonSelect = ({ titles, appliedClassName='button-select-applied', onSelect }: Props) => {
    const [selected, setSelected] = useState<number>(0);
    
    return (
        <div className='button-select'>
            { titles.map((title, i) => (
                <Button key={i} onClick={() => { setSelected(i); onSelect?.(i) }} className={`button-select-btn ${selected == i ? appliedClassName : ''}`}>
                    { title }
                </Button>
            ))}
        </div>
    )
}