import { useState } from 'react';
import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        company: '',
        service: '',
        vision: '',
        project: '',
    });

    return (
        <section id="contact" className="contact-page">

            <div className="contact-hero">
                <span>LET'S CONNECT</span>

                <h1>Great ideas start with a conversation.</h1>

                <p>
                    Whether you already have a vision or you're
                    still exploring possibilities, we're here
                    to help bring your ideas to life.
                </p>
            </div>

            <div className="contact-content">

                <div className="contact-sidebar">
                    <div className="contact-info">
                        <h2>Get in touch.</h2>

                        <p>
                            Prefer a conversation? Reach out to
                            our team directly.
                        </p>

                        <div className="contact-method">
                            <h3>Email us</h3>
                            <a href="mailto:vfo.dev.org@gmail.com">
                                vfo.dev.org@gmail.com
                            </a>
                        </div>

                        <div className="contact-method">
                            <h3>Primary contact</h3>
                            <p>Number to be added</p>
                        </div>

                        <div className="contact-method">
                            <h3>Alternative contact</h3>
                            <p>Number to be added</p>
                        </div>

                        <div className="contact-method">
                            <h3>WhatsApp Business</h3>
                            <p>Number to be added</p>
                        </div>

                        <p>South Africa · Operating remotely</p>
                    </div>

                    <div className="contact-guidance">
                        <h2>Not sure where to start?</h2>

                        <p>
                            You don't need a complete plan or
                            technical knowledge. Sometimes, all
                            it takes is a conversation to turn a
                            simple idea into something extraordinary.
                        </p>

                        <strong>We're here to guide you.</strong>
                    </div>
                </div>


                <div className="contact-form">
                    <h2>Tell us about your project.</h2>

                    <p className="contact-intro">
                        Your idea is just the beginning.
                        The possibilities are endless.
                    </p>

                    <form onSubmit={(e) => e.preventDefault()}>

                        <div className="contact-field">
                            <label htmlFor="fullName">Full name *</label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="email">Email address *</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="Enter your email address"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="company">
                                Company name (optional)
                            </label>
                            <input
                                id="company"
                                name="company"
                                type="text"
                                placeholder="Enter your company name"
                                autoComplete="organization"
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="service">
                                Which service are you interested in? *
                            </label>

                            <select
                                id="service"
                                name="service"
                                defaultValue=""
                                required
                            >
                                <option value="" disabled>
                                    Select a service
                                </option>
                                <option>Website Development</option>
                                <option>Mobile App Development</option>
                                <option>E-commerce Solutions</option>
                                <option>Custom Software Development</option>
                                <option>Deployment & Hosting</option>
                                <option>Maintenance & Support</option>
                                <option>I'm not sure yet</option>
                            </select>
                        </div>

                        <div className="contact-field">
                            <label htmlFor="vision">
                                Tell us about your vision
                            </label>

                            <textarea
                                id="vision"
                                name="vision"
                                rows="3"
                                placeholder="What would you like to achieve?"
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="project">
                                Describe your project
                            </label>

                            <textarea
                                id="project"
                                name="project"
                                rows="5"
                                placeholder="Tell us about your idea, desired features or specific requirements..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="contact-button"
                        >
                            Let's Build Together →
                        </button>

                    </form>
                </div>


            </div>

            <p className="contact-slogan">
                You envision it. We bring it to life.
            </p>

        </section>
    );
}

export default Contact;