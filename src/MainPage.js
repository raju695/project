import React from 'react'
import logo from './Assets/logo/logo.jpg'
import ImageScroll from './ImageScroll';
// import sbtet from './Assets/images/apt.jpg'
import { Container } from 'react-bootstrap';
import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa'
import { useRef } from 'react';
import aptvideo from './Assets/images/aptvideo.mp4';

import sbtetLogo from './Assets/logo/sbtet_Logo1.png';
import logo2 from './Assets/logo/logo2.png';


function Main() {
    const contactSectionRef = useRef(null);

    const scrollToContact = () => {
        if (contactSectionRef.current) {
            contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <Container>
                <div className='mainpage'>
                    <header>
                        <a href="login" id='links'>Login <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-person-fill-lock" viewBox="0 0 16 16">
                            <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-9 8c0 1 1 1 1 1h5v-1a1.9 1.9 0 0 1 .01-.2 4.49 4.49 0 0 1 1.534-3.693C9.077 9.038 8.564 9 8 9c-5 0-6 3-6 4Zm7 0a1 1 0 0 1 1-1v-1a2 2 0 1 1 4 0v1a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2Zm3-3a1 1 0 0 0-1 1v1h2v-1a1 1 0 0 0-1-1Z" />
                        </svg></a>
                        <a href="#contact-section" id='links' onClick={scrollToContact}>Contact <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-telephone-fill" viewBox="0 0 16 16">
                            <path fill-rule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z" />
                        </svg></a>
                    </header>
                    <div className='mainpage-div'>
    <img className="img" src={logo} alt='img' />
    <p>
        <span className='span'>
            <h1>ANDHRA POLYTECHNIC KAKINADA</h1>&emsp;<h6>Estb:1946</h6>
        </span>
        <h5>Jagannaickpur, Kakinada, 533002, PH:0884-2376192, Andhra Pradesh</h5>

        {/* New wrapper for logos and multi-line text */}
        <div className="title-with-logos">
            <img src={sbtetLogo} alt="Left Logo" className="side-logo" />
            <div className="title-text">
                <h3>STATE BOARD OF</h3>
                <h3>TECHNICAL EDUCATION & TRAINING</h3>
            </div>
            <img src={logo2} alt="Right Logo" className="side-logo" />
        </div>
        {/* <img src={sbtet} alt="image" /> */}
    </p>
</div>


                    <ImageScroll />
                    <br />
                    <div className='about-divs'>
                        <div className='about-library col-5'>
                            <h4>DEPARTMENT OF TECHNICAL EDUCATION <br /> ANDHRA POLYTECHNIC : KAKINADA LIBRARY RULES</h4><br />
                            <ol>
                                <li>EVERY PERSON WHO ENTERS THE LIBRARY HAS TO SIGN THE VISITORS REGISTER.</li><br />
                                <li>EVERY PERSON WHO WANT TO MEMBESHIP IN LIIBRARY HAS TO REGISTER FIRST.</li><br />
                                <li>BAGS, SNATCHES, PERSONAL BOOKS etc ARE NOT ALLOWED INTO THE  LIBRARY.</li><br />
                                <li>REQUESTED TO MAINTAIN SILENCE IN THE LIBRARY.</li><br />
                                <li>MEMBERS ARE RESPONSIBLE FOR ANY DAMAGE CAUSED BY THEM.</li><br />
                                <li>THE LIBRARIAN RESERVES THE RIGHT TO SUSPEND THE MEMBERSHIP OF ANY MEMBER FOUND MISBEHAVING.</li><br />
                                <li>FOR BOOKS RETURNED LATE,A PENALTY OF Rs.1  PER DAY IS CHARGED.</li><br />
                                <li>IN CASE OF BOOKS LOST THE BORROWER IS REQUIRED TO REPLACE THE BOOKS.</li><br />
                                <li>NO-DUES CERTIFICATE WILL BE ISSUED AT THE TIME OF LEAVING THE COLLEGE.</li>
                            </ol>
                        </div>
                        <h1 className='vertical-text'>ANDHRA POLYTECHNIC KAKINADA</h1>
                        <div className='col-5'>
                            <div className='about-library col-12' >
                                <h4>DEPARTMENT OF TECHNICAL EDUCATION <br /> ANDHRA POLYTECHNIC : KAKINADA</h4><br />
                                <ol>
                                    <h5>AVAILABLE BOOKS:</h5>
                                    <li>DEPARTMENT BOOKS FOR ALL BRANCHES</li><br />
                                    <li>GENERAL SUBJECTS BOOKS:PHYSICS, MATHS ,CHEMISTRY</li><br />
                                    <li>GENERAL FICTION,NON-FICTION BOOKS</li><br />
                                    <li>UPSC,ECET,GATE PREPERATION BOOKS</li><br />
                                    <li>NEWS PAPERS AND MAGAZINES</li><br />
                                    <li>PREVIOUS YEARS QUESTION PAPERS</li>
                                </ol>
                            </div><br />
                            <div className='about-library col-12'>
                                <h4>DEPARTMENT OF TECHNICAL EDUCATION <br /> ANDHRA POLYTECHNIC : KAKINADA</h4><br />
                                <ol>
                                    <h5>TIMINGS:</h5>
                                    <h6>9:30 AM to 6:00 PM</h6>
                                    <h6>🔘DIGITAL LIBRARY AVAILABLE</h6>
                                </ol>
                            </div>
                        </div>
                    </div><br />
                </div><br />
                <div className='d-flex map_vedio_div'>
                    <div className=' col-6'>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3816.898446587281!2d82.23037121486999!3d16.930300888354044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3827eb32268f59%3A0xf1eaf501d757f10e!2sAndhra+Polytechnic!5e0!3m2!1sen!2sin!4v1528653188337" width="95%" height="98%" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                    <div className='col-6'>
                        <video controls autoPlay>
                            <source src={aptvideo} type="video/mp4" />
                        </video>
                    </div>
                </div><br />
            </Container>

            <footer ref={contactSectionRef}>
                <p>©2024 <a href="/">Andhra Polytechnic Kakinada.</a> All rights reserved.</p>
                <div className='contact-details'>
                    <h3>PH:0884-2376192</h3>
                    <a href="https://www.facebook.com/andhrapolytechnic/" ><FaFacebook className='icon' /></a>
                    <a href="https://twitter.com/i/flow/login?redirect_after_login=%2Fapt_aptosa"><FaTwitter className='icon' /></a>
                    <a href="https://www.linkedin.com/company/aptcollege-kakinada"><FaLinkedin className='icon' /></a>
                       <a href="https://www.instagram.com/andhrapolytechnic/" ><FaInstagram className='icon' /></a>
                </div>
            </footer>
        </>
    )
}

export default Main;
