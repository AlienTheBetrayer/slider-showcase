import './PricingPage.css';
import { Header } from "../features/header/components/Header"
import { Footer } from '../features/footer/components/Footer';
import { LinkButton } from '../components/LinkButton';

export const PricingPage = () => {
    return (
        <div className='page'>
            <Header/>

            <section className='section-pricing'>
                <PricingCards/>
                <PricingCTA/>
            </section>

            <Footer/>
        </div>
    )
}

const PricingCards = () => {
    return (
        <>
            <h1>Pricing plans</h1>
            <div className='section-pricing-cards'>
                <div className='section-pricing-card'>
                    <h2>Free</h2>
                    <p>0.00$ USD</p>
                    <p>Only for basic purposes, a single slider and a couple of properties attached to it.</p>
                    <p>Choose this if you're broke... :(</p>
                    <LinkButton to='/purchase' className='section-pricing-card-button'>Get started</LinkButton>
                </div>

                <div className='section-pricing-card section-pricing-card-standard'>
                    <h2>Standard</h2>
                    <p>3.49$ USD</p>
                    <p>This can already be used for advanced purposes, multiple sliders with multiple properties attached, animations included.</p>
                    <p>Choose this if you know what you're doing</p>
                    <LinkButton to='/purchase' className='section-pricing-card-button'>Get to work</LinkButton>
                </div>

                <div className='section-pricing-card'>
                    <h2>Enterprise</h2>
                    <p>6.99$ USD</p>
                    <p>This one is used for enterprise purposes only, if you're running a company and using this everywhere in your project, use this then.</p>
                    <p>Choose this if you're rich!</p>
                    <LinkButton to='/purchase' className='section-pricing-card-button'>Start creating</LinkButton>
                </div>
            </div>
            <hr/>
        </>
    )
}

const PricingCTA = () => {
    return (
        <>
            <h1>Start creating!</h1>
            <p>We encourage you to start creating with our product and never give in to the urges to leave this website, it should be your ally, remember that! Our product is going to help you achieve new heights and amass numbers you've never seen before.</p>
            <LinkButton className='section-whyus-purchase' to='/purchase'>Proceed to Purchase</LinkButton>
        </>
    )
}