import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faPhoneAlt, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '../styles/Contact.css';
function Contact(){
    return (
        <div className="first-main">
            <div className="text-main">
                <h1>Contact Us</h1>
                <p>
                    LET'S CONNECT: We're here to help, and we’d love to hear from you!
                    Whether you have a question, comment, or just want to chat, 
                    you can reach out to us through the contact form on this page,
                    or by phone, email, or social media.
                </p>
            </div>
            <div className="second-main">
                <div className="contact-form">
                    <div className="contact">
                        <button className="contact-button">
                        <FontAwesomeIcon icon={faComments} />Via Support Chat</button>
                        <button className="contact-button">
                        <FontAwesomeIcon icon={faPhoneAlt} /> Via Call</button>
                    </div>
                    <div className="form-section">
                        <button className = 'via'>
                        <FontAwesomeIcon icon={faEnvelope} /> VIA EMAIL FORM</button>
                        <form className="contact-form">
                            <label>Name</label>
                            <input type="text" name="name" />
                            <label>Email</label>
                            <input type="email" name="email" />
                            <label>Text</label>
                            <textarea name="text" rows="4"></textarea>
                            <button type="submit" className="submit-button">Submit</button>
                        </form>
                    </div>
                </div>
                <div className="service-info">
                    <img src= "/service.png" alt="24/7 Service" className='service' />
                </div>
            </div>
        </div>
    );
}
export default Contact;