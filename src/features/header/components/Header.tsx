import './Header.css';
import { LinkButton } from '../../../components/LinkButton';

export const Header = () => {
    return (
        <header className='header'>
            <nav className='header-nav'>
                <LinkButton className='header-home' to='/home'>Home</LinkButton>

                <div className='header-section'>
                    <LinkButton className='header-sliders'to='/sliders'>Sliders</LinkButton>
                    <LinkButton className='header-pricing' to='/pricing'>Pricing</LinkButton>
                    <LinkButton className='header-whyus' to='/whyus'>Why us?</LinkButton>
                </div>

                <LinkButton className='header-purchase' to='/purchase'>Purchase</LinkButton>
            </nav>
        </header>
    )
}