import React from 'react'
import img1 from './Assets/images/IMG-20240927-WA0001.jpg'
import img2 from './Assets/images/IMG-20240930-WA0002.jpg'
import img3 from './Assets/images/IMG-20240930-WA0004.jpg'
import img4 from './Assets/images/IMG-20241002-WA0004.jpg'
import img5 from './Assets/images/IMG-20241002-WA0006.jpg'

import { Container } from 'react-bootstrap'
function ImageScroll() {
    return (
        <>
            <Container>
                <div className='logos'>

                    <div className='logos-slide'>
                        <img src={img1} alt="image1" className='slide_image' width={"105"} />
                        <img src={img2} alt="image2" className='slide_image' width={"105"} />
                        <img src={img3} alt="image3" className='slide_image' width={"105"} />
                        <img src={img4} alt="image4" className='slide_image' width={"105"} />
                        <img src={img5} alt="image5" className='slide_image' width={"105"} />
                        <img src={img1} alt="image1" className='slide_image' width={"105"} />
                        <img src={img2} alt="image2" className='slide_image' width={"105"} />
                        <img src={img3} alt="image3" className='slide_image' width={"105"} />
                        <img src={img4} alt="image4" className='slide_image' width={"105"} />
                        <img src={img5} alt="image5" className='slide_image' width={"105"} />

                    </div>
                    <div className='logos-slide'>
                        <img src={img1} alt="image1" className='slide_image' width={"105"} />
                        <img src={img2} alt="image2" className='slide_image' width={"105"} />
                        <img src={img3} alt="image3" className='slide_image' width={"105"} />
                        <img src={img4} alt="image4" className='slide_image' width={"105"} />
                        <img src={img5} alt="image5" className='slide_image' width={"105"} />
                        <img src={img1} alt="image1" className='slide_image' width={"105"} />
                        <img src={img2} alt="image2" className='slide_image' width={"105"} />
                        <img src={img3} alt="image3" className='slide_image' width={"105"} />
                        <img src={img4} alt="image4" className='slide_image' width={"105"} />
                        <img src={img5} alt="image5" className='slide_image' width={"105"} />

                    </div>

                </div>
            </Container>
        </>
    )
}

export default ImageScroll
