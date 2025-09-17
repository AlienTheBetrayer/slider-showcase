import pic1 from '../assets/firstSlider/pic1.jpg'
import pic2 from '../assets/firstSlider/pic2.jpg'
import pic3 from '../assets/firstSlider/pic3.jpg'
import pic4 from '../assets/firstSlider/pic4.jpg'
import pic5 from '../assets/firstSlider/pic5.jpg'
import pic6 from '../assets/firstSlider/pic6.jpg'
import pic7 from '../assets/firstSlider/pic7.jpg'
import pic8 from '../assets/firstSlider/pic8.jpg'
import pic9 from '../assets/firstSlider/pic9.jpg'
import pic10 from '../assets/firstSlider/pic10.jpg'
import black from '../assets/firstSlider/black.png'
import white from '../assets/firstSlider/white.png'

import img1 from '../assets/secondSlider/pic1.jpg'
import img2 from '../assets/secondSlider/pic2.jpg'
import img3 from '../assets/secondSlider/pic3.jpg'
import img4 from '../assets/secondSlider/pic4.jpg'
import img5 from '../assets/secondSlider/pic5.png'
import img6 from '../assets/secondSlider/pic6.jpg'
import img7 from '../assets/secondSlider/pic7.jpg'
import img8 from '../assets/secondSlider/pic8.jpg'
import img9 from '../assets/secondSlider/pic9.jpg'
import img10 from '../assets/secondSlider/pic10.png'
import img11 from '../assets/secondSlider/pic11.jpeg'
import img12 from '../assets/secondSlider/pic12.jpg'

import pict1 from '../assets/thirdSlider/pic1.png'
import pict2 from '../assets/thirdSlider/pic2.png'
import pict3 from '../assets/thirdSlider/pic3.png'
import pict4 from '../assets/thirdSlider/pic4.png'
import pict5 from '../assets/thirdSlider/pic5.png'
import pict6 from '../assets/thirdSlider/pic6.png'
import pict7 from '../assets/thirdSlider/pic7.png'
import pict8 from '../assets/thirdSlider/pic8.png'

import './SliderPage.css';

import { Slider } from '../features/slider/components/Slider';
import { Header } from '../features/header/components/Header';

import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import theme from 'react-syntax-highlighter/dist/esm/styles/prism/nord';
import { Footer } from '../features/footer/components/Footer'

export const SliderPage = () => {
    return (
        <div className='page'>
            <Header/>

            <section className='section-slider'>
                <SectionSliders/>
                <SectionUsage/>
            </section>

            <Footer/>
        </div>
    )
}

interface imagesObject {
    first: string[];
    second: string[];
    third: string[];
}

const SectionSliders = () => {
    const images: imagesObject = {
        first: [pic1, pic2, pic3, pic4, pic5, pic6, pic7, pic8, pic9, pic10, black, white],
        second: [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12],
        third: [pict1, pict2, pict3, pict4, pict5, pict6, pict7, pict8]
    };

    return (
        <>
            <h1>&lt;Slider&gt; JSX component — showcase</h1>

            <article>
                <h2>Full functionality</h2>
                <SliderContainer images={images.first} autoRepeatDelay={2000}/>
                <hr/>
            </article>

            <article>
                <h2>A set of images that you can swipe (works on Mobile & PC)</h2>
                <SliderContainer images={images.second} pagination={false} buttons={false}/>
                <hr/>

            </article>

            <article>
                <h2>Pagination buttons on the bottom (clickable)</h2>
                <SliderContainer images={images.third} buttons={false}/>
                <hr/>
            </article>

            <article>
                <h2>Navigation buttons on the sides</h2>
                <SliderContainer images={images.third} pagination={false}/>
                <hr/>
            </article>
        </>
    )
}

interface SliderContainerProps {
    images: string[];
    [key: string]: any;
}

const SliderContainer = ({ images, ...rest }: SliderContainerProps) => {
    return (
        <div className='slider-container'>
            <Slider {...rest}>
                { images.map(img => (
                    <div key={img} className='elem'>
                        <img src={img} alt='content' draggable={false}/>
                    </div>
                ))}
            </Slider>
        </div>
    )
}

const SectionUsage = () => {
    const looping = `// A collection of images stored in an array:
<Slider {...rest}>
    { images.map((img) => (
        <div key={img} className='elem'>
            <img src={img} alt='content' draggable={false} />
        </div>
    ))}
</Slider>`;
    const parameters =`<Slider pagination={false} buttons={false} autoRepeat={10000}>
    {/* ... your own styled JSX ... */}
</Slider>`;
    const interface_ =`interface Props {
    children: React.ReactNode;  // actual content (your JSX inside <></>, no need to explicitly specify)
    pagination?: boolean;       // centered clickable navigation mini-buttons at the bottom
    buttons?: boolean;          // left and right navigation buttons
    scrollbar?: boolean;        // scrollbar at the top that follows your progress
    animations?: boolean;       // animations that show up at the start
    autoRepeat?: number;        // amount of delay in between repeats
};`;
    const importing = `import { Slider } from '../features/slider/components/Slider';
// or anywhere you had imported the library`;

    return (
        <>
            <h1>General usage in code</h1>

            <article>
                <h2>Looping through an array of images</h2>
                <SectionUsageHighlighter code={looping}/>
                <hr/>
            </article>

            <article>
                <h2>Changing parameters</h2>
                <SectionUsageHighlighter code={parameters}/>
                <h3>Parameters interface</h3>
                <SectionUsageHighlighter code={interface_}/>
                <hr/>
            </article>

            <article>
                <h2>Importing</h2>
                <SectionUsageHighlighter code={importing}/>
            </article>
        </>
    )
}

interface SectionUsageHighlighterProps {
    code: string;
}

const SectionUsageHighlighter = ({ code }: SectionUsageHighlighterProps) => {
    return (
        <SyntaxHighlighter language='jsx' style={ theme }  showLineNumbers wrapLines wrapLongLines customStyle={{ fontFamily: 'Consolas, monospace', fontSize: '16px', background: 'hsla(220, 16%, 10%, 1.00)'}}>
            { code }
        </SyntaxHighlighter>
    )
}