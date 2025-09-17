import { useState } from 'react';
import { Button } from '../../components/Button';
import './QuestionElement.css';

interface Props {
    title: string;
    children: React.ReactNode;
}

export const QuestionElement = ({ title, children }: Props) => {
    const [isShown, setShown] = useState<boolean>(false);

    return (
        <div className='question-element'>
            <Button onClick={() => setShown(prev => !prev)}>
                <h3>
                    <span>{isShown ? '-' : '+'}</span>
                    {title}
                </h3>
            </Button>

            { isShown && <p> { children } </p> }
        </div>
    )
}