import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
    return (
        <footer className='footer'>
            <nav className='footer-nav'>
                <div className='footer-content'>
                    <div>
                        <div className='footer-content-element'>
                            <h3>Slider Corporation</h3>
                            <p>Founded in 2025, Slider is committed to delivering innovative solutions that make life easier and more connected. Our team values creativity, reliability, and continuous improvement to ensure we meet the evolving needs of our clients worldwide.</p>
                            <p>Always improve.</p>
                        </div>
                    </div>

                    <div className='footer-content-links'>
                        <div className='footer-content-element'>
                            <h3>Navigation</h3>
                            <Link to='/home' onClick={() => window.scrollTo(0, 0)}>Home</Link>
                            <Link to='/sliders' onClick={() => window.scrollTo(0, 0)}>Sliders</Link>
                            <Link to='/pricing' onClick={() => window.scrollTo(0, 0)}>Pricing</Link>
                            <Link to='/whyus' onClick={() => window.scrollTo(0, 0)}>Why us?</Link>
                            <Link to='/purchase' onClick={() => window.scrollTo(0, 0)}>Purchase</Link>
                        </div>

                        <div className='footer-content-element'>
                            <h3>Resources</h3>
                            <Link to='/'>GitHub</Link>
                            <Link to='/'>OpenAI</Link>
                            <Link to='/'>Microsoft</Link>
                            <Link to='/'>Google</Link>
                            <Link to='/'>Mojang</Link>
                        </div>

                        <div className='footer-content-element'>
                            <h3>Socials</h3>
                            <Link to='/'>Facebook</Link>
                            <Link to='/'>Instagram</Link>
                            <Link to='/'>TikTok</Link>
                            <Link to='/'>YouTube</Link>
                            <Link to='/'>Snapchat</Link>
                        </div>
                    </div>
                </div>

                <hr/>
                <div className='copyright'>
                    <p>© 2025 Sliders. All rights reserved. This website and its contents must never be copied.</p>
                    <div className='copyright-links'>
                        <Link to='/'>Terms</Link>
                        <Link to='/'>Privacy</Link>
                        <Link to='/'>Compliances</Link>
                    </div>
                </div>
            </nav>
        </footer>
    )
}