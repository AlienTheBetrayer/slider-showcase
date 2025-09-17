import './WhyUsPage.css';

import { Header } from "../features/header/components/Header"
import { Footer } from '../features/footer/components/Footer';
import { LinkButton } from '../components/LinkButton';

export const WhyUsPage = () => {
    return (
        <div className='page'>
            <Header/>

            <WhyUsTable/>
            <WhyUsDescription/>

            <Footer/>
        </div>
    )
}

const WhyUsTable = () => {
    return (
        <section className='section-whyus-table'>
            <article>
                <h1>Why us?</h1>

                <table className='whyus-table'>
                    <thead className='whyus-thead'>
                        <tr>
                            <td>Feature</td>
                            <td>Other libraries</td>
                            <td>Doing it yourself</td>
                            <td>Choosing us</td>
                        </tr>
                    </thead>
                    
                    <tbody className='whyus-tbody'>
                        <tr>
                            <td className='td-feature'>Maintainability</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>  
                            <tr>
                            <td className='td-feature'>Scalability</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Slider</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Typescript</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>React</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Parameters</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Animations</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Control</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Creativity</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Bugs</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Code patterns</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Affordable cost</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Feeling good</td>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>
                        <tr>
                            <td className='td-feature'>Experience</td>
                            <td className='td-data td-data-yes'/>
                            <td className='td-data td-data-no'/>
                            <td className='td-data td-data-yes'/>
                        </tr>             
                    </tbody>
                </table>
            </article>
        </section>
    )
}

const WhyUsDescription = () => {
    return (
        <section className='section-whyus-description'>
            <h1>So... what are you waiting for?</h1>
            <p>Embark on an adventurous journey with our &lt;Slider&gt; component, never miss out on a single detail, always work within the flow and never let external libraries fallbacks ever slow down your journey. It'll never happen with our library.</p>
            <p>We know how tough it is to spend hours trying to figure out how something works.</p>
            <LinkButton className='section-whyus-purchase' to='/purchase'>Proceed to Purchase</LinkButton>
        </section>
    )
}