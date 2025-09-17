import img1 from '../assets/websiteShowcase/img1.png'
import img2 from '../assets/websiteShowcase/img2.png'
import img3 from '../assets/websiteShowcase/img3.png'
import img4 from '../assets/websiteShowcase/img4.png'
import img5 from '../assets/websiteShowcase/img5.png'

import pic1 from '../assets/codeShowcase/img1.png'
import pic2 from '../assets/codeShowcase/img2.png'
import pic3 from '../assets/codeShowcase/img3.png'
import pic4 from '../assets/codeShowcase/img4.png'
import pic5 from '../assets/codeShowcase/img5.png'
import pic6 from '../assets/codeShowcase/img6.png'

import { Footer } from "../features/footer/components/Footer"
import { Header } from "../features/header/components/Header"
import { Slider } from "../features/slider/components/Slider"

import './HomePage.css';
import { LinkButton } from '../components/LinkButton'
import { Questions } from '../features/questions/Questions'
import { QuestionElement } from '../features/questions/QuestionElement'

export const HomePage = () => {
    return (
        <div className='page'>
            <Header/>

            <section className='section-home'>
                <ShowcaseSlider/>
                <SlidersGrid/>
                <Description/>
                <HomeQuestions/>
                <CTA/>
            </section>

            <Footer/>
        </div>
    )
}

const ShowcaseSlider = () => {
    const images: string[] = [img1, img2, img3, img4, img5];

    return (
        <>
            <h1>Website Showcase</h1>
            <p>You can take a quick look at our website below, if you're that lazy..</p>
            <div className='slider-container'>
                <Slider buttons={false} autoRepeatDelay={3000}>
                    { images.map(img => (
                        <div className='elem'>
                            <img src={img} alt='content' draggable={false}/>
                        </div>
                    ))}
                </Slider>
            </div>
            <hr/>
        </>
    )
}

const SlidersGrid = () => {
    const images: string[] = [pic1, pic2, pic3, pic4, pic5, pic6];

    return (
        <>
            <h1>Code Showcase</h1>
            <p>Here you can look at our codebase! A lot of it might seem very depressing at first, but it's just that art is subjective, and we are artists.</p>
            <div className='sliders-grid'>
                { images.map(img => (
                    <div key={img} className='sliders-grid-element'>
                        <Slider buttons={false}>
                            <img src={img} alt='content' draggable={false}/>
                        </Slider>
                    </div>
                ))}
            </div>
            <hr/>
        </>
    )
}

const Description = () => {
    return (
        <>
            <h1>Our Philosophy</h1>

            <h2>Project</h2>
            <p>This project was fun to make, it took me around 1 day to make this website, and the same amount of time to make the slider component, around 6-8 per day, 16 hours </p>

            <h2>Why was this even created?</h2>
            <p>Initially I just wanted to make a custom slider, built from scratch, pretty much the whole idea of this website could be true, and then I wanted to make a small showcase website for it, not sure why, I won't ever publish this library anywhere..</p>

            <h2>Content</h2>
            <p>The content on this home-page could be not the most informative, but we are desperate right now and hungry, like literally, we haven't eaten for a whole day</p>

            <h2>Improvement</h2>
            <p>We have improved from this project a lot, in particular using rare React hooks, such as useReducer(), useLayoutEffect(), we haven't used them before, so.., that's a win!</p>
            <hr/>
        </>
    )
}

const HomeQuestions = () => {
    return (
        <>
            <h1>Frequently Asked Questions</h1>
            <Questions>
                <QuestionElement title='What is your mission?'>
                    Our mission is to provide something to hello world!
                </QuestionElement>

                <QuestionElement title='Do you think you can change the world?'>
                    Of course!
                </QuestionElement>

                <QuestionElement title='What plans do you recommend?'>
                    We actually recommend trying it out first, then transitioning toward the Standard plan.
                </QuestionElement>

                <QuestionElement title='How long have you spent working on this project?'>
                    Around 16 hours, give or take a couple of hours.
                </QuestionElement>

                <QuestionElement title='Did this project use any UI library?'>
                    No. Everything is built from scratch.
                </QuestionElement>

                <QuestionElement title='Will you add this to your portflio?'>
                    Yes! I will for sure, it might be a great addition to my final portfolio project.
                </QuestionElement>

                <QuestionElement title='How did you engineer this particular thing?'>
                    This question thing is a component thing. Everything is dissected into different components and completely reusable, as in, if I wanted to add another set of questions, it would take me a couple of lines of code, everything else is automatic, take buttons, for example, they're all automatic, and state managed.
                </QuestionElement>

                <QuestionElement title='When will you start engineering your next project?'>
                    Probably next week. Although the foundation will have been laid by the end of this week, for sure.
                </QuestionElement>                
            </Questions>
        </>
    )
}

const CTA = () => {
    return (
        <>
            <h1>Ready to invest?</h1>
            <p>Now that you have read my story, you are ready to buy my products and invest! It's just a matter of time before we get rich! You invest - I work, We get rich! (this is very serious)</p>
            <LinkButton className='section-whyus-purchase' to='/purchase'>Let's do it</LinkButton>
        </>
    )
}