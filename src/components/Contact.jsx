
import { useState, useRef } from 'react';
import { submitEnquiry } from '../services/enquiryService';
import { CONTACT_DETAILS } from '../config/contactDetails';
import PrivacyPolicy from './PrivacyPolicy';
import './Contact.css';

const CONTACT_HERO_VIDEO = '/hero1-optimized.mp4';

// ==========================================
// SERVICES - PROVISIONAL
// ==========================================

const SERVICES = [
    'Website Development',
    'Mobile App Development',
    'E-commerce Solutions',
    'Custom Software Development',
    'Deployment & Hosting',
    'Maintenance & Support',
    "I'm not sure yet",
];

// ==========================================
// PROJECT BUDGET RANGES
// ==========================================

const BUDGET_RANGES = [
    'Below R4,500',
    'R4,500 – R7,999',
    'R8,000 – R14,999',
    'R15,000 – R24,999',
    'R25,000 – R35,000',
    'Above R35,000',
    "I'm not sure yet",
    "I'd prefer to discuss this with your team",
];

// ==========================================
// PROJECT TIMELINES
// ==========================================

const TIMELINES = [
    'As soon as possible',
    'Within a month',
    'Within 1–3 months',
    'More than 3 months',
    "I'm flexible",
    "I'm just exploring my options",
];

const CONTACT_METHODS = [
    'Email',
    'Phone call',
    'WhatsApp',
];

// ==========================================
// INITIAL FORM DATA
// ==========================================

const INITIAL_FORM_DATA = {
    fullName: '',
    email: '',
    company: '',
    service: '',
    vision: '',
    project: '',
    budget: '',
    timeline: '',
    contactMethod: 'Email',
    phone: '',
    additionalInfo: '',
};

// ==========================================
// CONTACT COMPONENT
// ==========================================

function Contact() {

    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        ...INITIAL_FORM_DATA,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [submissionSuccess, setSubmissionSuccess] =
        useState(false);

    const [submissionError, setSubmissionError] =
        useState('');

    const formRef = useRef(null);
    const submittingRef = useRef(false);
    const privacyDialogRef = useRef(null);

    // ======================================
    // PRIVACY POLICY MODAL
    // ======================================

    const openPrivacyPolicy = () => {
        const dialog = privacyDialogRef.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }
    };

    const closePrivacyPolicy = () => {
        privacyDialogRef.current?.close();
    };

    // ======================================
    // UPDATE FORM INFORMATION
    // ======================================

    const handleChange = (e) => {

        const { name, value } = e.target;

        e.target.setCustomValidity('');

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));

        setSubmissionError('');
    };

    // ======================================
    // NAVIGATION AND SCROLLING
    // ======================================

    const scrollToForm = () => {

        requestAnimationFrame(() => {

            formRef.current?.scrollIntoView({
                behavior: 'auto',
                block: 'start',
            });

            formRef.current?.focus({
                preventScroll: true,
            });

        });

    };

    const goToStep = (nextStep) => {

        if (submittingRef.current) return;

        setSubmissionError('');
        setStep(nextStep);

        scrollToForm();
    };

    const handleNext = (e) => {

        e.preventDefault();

        if (step === 1 && !formData.fullName.trim()) {

            const nameInput =
                e.currentTarget.elements.namedItem('fullName');

            nameInput.setCustomValidity(
                'Please enter your full name.'
            );

            nameInput.reportValidity();
            return;
        }

        if (
            step === 2 &&
            formData.contactMethod !== 'Email'
        ) {

            const phone = formData.phone.trim();

            const digitCount =
                phone.replace(/\D/g, '').length;

            if (
                !/^\+?[\d\s().-]+$/.test(phone) ||
                digitCount < 7 ||
                digitCount > 15
            ) {

                const phoneInput =
                    e.currentTarget.elements.namedItem('phone');

                phoneInput.setCustomValidity(
                    'Please enter a valid contact number.'
                );

                phoneInput.reportValidity();
                return;
            }

        }

        if (step < 3) {
            goToStep(step + 1);
        }

    };

    const handleBack = () => {

        if (step > 1) {
            goToStep(step - 1);
        }

    };

    // ======================================
    // SUBMIT ENQUIRY TO BACKEND
    // ======================================

    const handleSubmitEnquiry = async () => {

        if (submittingRef.current) return;

        submittingRef.current = true;

        setIsSubmitting(true);
        setSubmissionError('');

        try {

            const enquiry = {
                ...formData,

                phone:
                    formData.contactMethod === 'Email'
                        ? ''
                        : formData.phone,
            };

            await submitEnquiry(enquiry);

            // Only display success after API confirmation

            setSubmissionSuccess(true);

            // Clear client information after success

            setFormData({
                ...INITIAL_FORM_DATA,
            });

            scrollToForm();

        } catch (error) {

            setSubmissionError(
                error instanceof Error
                    ? error.message
                    : 'We could not confirm your enquiry submission.'
            );

        } finally {

            submittingRef.current = false;

            setIsSubmitting(false);

        }

    };

    // ======================================
    // START ANOTHER ENQUIRY
    // ======================================

    const handleReset = () => {

        setFormData({
            ...INITIAL_FORM_DATA,
        });

        setStep(1);
        setSubmissionSuccess(false);
        setSubmissionError('');

        scrollToForm();
    };

    // ======================================
    // PREPARE ENQUIRY REVIEW INFORMATION
    // ======================================

    const projectDetails = [
        ['Full name', formData.fullName],
        ['Email address', formData.email],
        ['Company name', formData.company],
        ['Selected service', formData.service],
        ['Project vision', formData.vision],
        ['Project description', formData.project],
    ];

    const projectPreferences = [
        ['Estimated budget', formData.budget],
        ['Project timeline', formData.timeline],
        ['Preferred contact method', formData.contactMethod],

        ...(formData.contactMethod !== 'Email'
            ? [['Contact number', formData.phone]]
            : []),

        ['Additional information', formData.additionalInfo],
    ];

    return (

        <section id="contact" className="contact-page">

            {/* ==================================
                CONTACT HERO
                ================================== */}

            <div className="contact-hero">

                <video
                    className="contact-hero-video"
                    src={CONTACT_HERO_VIDEO}
                    poster="/hero1-poster.webp"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                />

                <div
                    className="contact-hero-overlay"
                    aria-hidden="true"
                />

                <div className="contact-hero-content">

                    <div className="contact-hero-text">

                        <span className="contact-eyebrow">
                            LET'S CONNECT
                        </span>

                        <h1>
                            Great ideas start with a conversation.
                        </h1>

                        <p>
                            Whether you already have a vision or you're
                            still exploring possibilities, we're here
                            to help bring your ideas to life.
                        </p>

                    </div>

                    <div
                        className="contact-hero-graphic"
                        aria-hidden="true"
                    >
                        <svg
                            width="120"
                            height="120"
                            viewBox="0 0 120 120"
                            fill="none"
                        >
                            <circle
                                cx="60"
                                cy="60"
                                r="45"
                                stroke="rgba(255,255,255,0.35)"
                                strokeWidth="1.5"
                                strokeDasharray="4 5"
                                className="contact-graphic-orbit"
                            />

                            <path
                                d="M30 34 H78 Q86 34 86 42 V66
                                   Q86 74 78 74 H50 L34 86
                                   V74 H30 Q22 74 22 66 V42
                                   Q22 34 30 34 Z"
                                fill="rgba(27,77,46,0.45)"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinejoin="round"
                            />

                            <circle
                                cx="40"
                                cy="54"
                                r="3"
                                fill="white"
                            />

                            <circle
                                cx="54"
                                cy="54"
                                r="3"
                                fill="white"
                            />

                            <circle
                                cx="68"
                                cy="54"
                                r="3"
                                fill="white"
                            />

                            <circle
                                cx="87"
                                cy="87"
                                r="5"
                                fill="white"
                                className="contact-graphic-pulse"
                            />

                        </svg>
                    </div>

                </div>

            </div>

            <div className="contact-content">

                {/* ==================================
                    CONTACT INFORMATION
                    ================================== */}

                <aside className="contact-sidebar">

                    <div className="contact-info">

                        <h2>Get in touch.</h2>

                        <p>
                            Prefer a conversation? Reach out to
                            our team directly.
                        </p>

                        <div className="contact-method">

                            <h3>Email us</h3>

                            <a href={`mailto:${CONTACT_DETAILS.email}`}>
                                {CONTACT_DETAILS.email}
                            </a>

                        </div>

                        <div className="contact-method">

                            <h3>Primary contact</h3>

                            {CONTACT_DETAILS.primaryPhone ? (

                                <a href={`tel:${CONTACT_DETAILS.primaryPhone}`}>
                                    {CONTACT_DETAILS.primaryPhone}
                                </a>

                            ) : (

                                <p>Number to be added</p>

                            )}

                        </div>

                        <div className="contact-method">

                            <h3>Alternative contact</h3>

                            {CONTACT_DETAILS.alternativePhone ? (

                                <a href={`tel:${CONTACT_DETAILS.alternativePhone}`}>
                                    {CONTACT_DETAILS.alternativePhone}
                                </a>

                            ) : (

                                <p>Number to be added</p>

                            )}

                        </div>

                        <div className="contact-method">

                            <h3>WhatsApp Business</h3>

                            {CONTACT_DETAILS.whatsapp ? (

                                <a
                                    href={`https://wa.me/${CONTACT_DETAILS.whatsapp.replace(/\D/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Chat with us
                                </a>

                            ) : (

                                <p>Number to be added</p>

                            )}

                        </div>

                        <p className="contact-location">
                            South Africa · Operating remotely
                        </p>

                    </div>

                    <div className="contact-guidance">

                        <h2>Not sure where to start?</h2>

                        <p>
                            You don't need a complete plan or
                            technical knowledge. Sometimes, all
                            it takes is a conversation to turn a
                            simple idea into something extraordinary.
                        </p>

                        <strong>
                            We're here to guide you.
                        </strong>

                    </div>

                </aside>

                {/* ==================================
                    PROJECT ENQUIRY FORM
                    ================================== */}

                <div
                    className="contact-form"
                    ref={formRef}
                    tabIndex={-1}
                    aria-busy={isSubmitting}
                >

                    {/* Progress indicator */}

                    {!submissionSuccess && (

                        <div className="contact-progress">

                            <div className="contact-progress-heading">

                                <span>STEP {step} OF 3</span>

                                <span>
                                    {step === 1 && 'Project details'}
                                    {step === 2 && 'Project preferences'}
                                    {step === 3 && 'Review enquiry'}
                                </span>

                            </div>

                            <div
                                className="contact-progress-track"
                                role="progressbar"
                                aria-label="Enquiry progress"
                                aria-valuemin={0}
                                aria-valuemax={3}
                                aria-valuenow={step}
                            >

                                {[1, 2, 3].map((number) => (

                                    <div
                                        key={number}
                                        className={
                                            number <= step
                                                ? 'contact-progress-segment active'
                                                : 'contact-progress-segment'
                                        }
                                    />

                                ))}

                            </div>

                        </div>

                    )}

                    {/* ==================================
                        STEP 1 - PROJECT DETAILS
                        ================================== */}

                    {!submissionSuccess && step === 1 && (

                        <>

                            <h2>Tell us about your project.</h2>

                            <p className="contact-intro">
                                Your idea is just the beginning.
                                The possibilities are endless.
                            </p>

                            {/* Privacy notice before data collection */}

                            <div className="contact-privacy">

                                <strong>Your privacy matters.</strong>

                                <p>
                                    We use the information you provide
                                    to review your project requirements
                                    and communicate with you about your
                                    enquiry.
                                </p>

                                <p>
                                    Your enquiry is transmitted through
                                    our email service provider. Please
                                    read our{' '}
                                    <button
                                        type="button"
                                        className="contact-privacy-link"
                                        onClick={openPrivacyPolicy}
                                    >
                                        Privacy Policy
                                    </button>
                                    {' '}for more information about how
                                    we handle your personal information.
                                </p>

                            </div>

                            <form onSubmit={handleNext}>

                                <div className="contact-field">

                                    <label htmlFor="fullName">
                                        Full name *
                                    </label>

                                    <input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        placeholder="Enter your full name"
                                        autoComplete="name"
                                        maxLength={120}
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="contact-field">

                                    <label htmlFor="email">
                                        Email address *
                                    </label>

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        maxLength={254}
                                        value={formData.email}
                                        onChange={handleChange}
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
                                        maxLength={200}
                                        value={formData.company}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="contact-field">

                                    <label htmlFor="service">
                                        Which service are you interested in? *
                                    </label>

                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="" disabled>
                                            Select a service
                                        </option>

                                        {SERVICES.map((service) => (

                                            <option
                                                key={service}
                                                value={service}
                                            >
                                                {service}
                                            </option>

                                        ))}

                                    </select>

                                </div>

                                <div className="contact-field">

                                    <label htmlFor="vision">
                                        Tell us about your vision
                                    </label>

                                    <textarea
                                        id="vision"
                                        name="vision"
                                        rows={3}
                                        maxLength={3000}
                                        placeholder="What would you like to achieve?"
                                        value={formData.vision}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="contact-field">

                                    <label htmlFor="project">
                                        Describe your project
                                    </label>

                                    <textarea
                                        id="project"
                                        name="project"
                                        rows={5}
                                        maxLength={5000}
                                        placeholder="Tell us about your idea, desired features or specific requirements..."
                                        value={formData.project}
                                        onChange={handleChange}
                                    />

                                </div>

                                <button
                                    type="submit"
                                    className="contact-button"
                                >
                                    Let's Build Together →
                                </button>

                            </form>

                        </>

                    )}

                    {/* ==================================
                        STEP 2 - PROJECT PREFERENCES
                        ================================== */}

                    {!submissionSuccess && step === 2 && (

                        <>

                            <h2>Let's shape your vision.</h2>

                            <p className="contact-intro">
                                Every project is unique.
                                Help us understand what works
                                best for you.
                            </p>

                            <form onSubmit={handleNext}>

                                <div className="contact-field">

                                    <label htmlFor="budget">
                                        What is your estimated project budget?
                                    </label>

                                    <span className="contact-optional">
                                        Optional · South African Rand (ZAR)
                                    </span>

                                    <select
                                        id="budget"
                                        name="budget"
                                        value={formData.budget}
                                        onChange={handleChange}
                                    >

                                        <option value="">
                                            Select your estimated budget
                                        </option>

                                        {BUDGET_RANGES.map((budget) => (

                                            <option
                                                key={budget}
                                                value={budget}
                                            >
                                                {budget}
                                            </option>

                                        ))}

                                    </select>

                                    <p className="contact-help">
                                        Your estimated budget helps us
                                        understand your expectations and
                                        recommend a suitable solution.
                                        All projects are individually quoted
                                        based on their scope and requirements.
                                    </p>

                                </div>

                                <fieldset className="contact-choice-group">

                                    <legend>
                                        When would you like your
                                        project completed?
                                    </legend>

                                    <p className="contact-optional">
                                        Optional
                                    </p>

                                    {TIMELINES.map((timeline) => (

                                        <label
                                            key={timeline}
                                            className={
                                                formData.timeline === timeline
                                                    ? 'contact-choice selected'
                                                    : 'contact-choice'
                                            }
                                        >

                                            <input
                                                type="radio"
                                                name="timeline"
                                                value={timeline}
                                                checked={
                                                    formData.timeline === timeline
                                                }
                                                onChange={handleChange}
                                            />

                                            <span>{timeline}</span>

                                        </label>

                                    ))}

                                    {formData.timeline && (

                                        <button
                                            type="button"
                                            className="contact-clear"
                                            onClick={() =>
                                                setFormData((previousData) => ({
                                                    ...previousData,
                                                    timeline: '',
                                                }))
                                            }
                                        >
                                            Clear selection
                                        </button>

                                    )}

                                </fieldset>

                                <fieldset className="contact-choice-group">

                                    <legend>
                                        How would you prefer us
                                        to contact you? *
                                    </legend>

                                    {CONTACT_METHODS.map((method) => (

                                        <label
                                            key={method}
                                            className={
                                                formData.contactMethod === method
                                                    ? 'contact-choice selected'
                                                    : 'contact-choice'
                                            }
                                        >

                                            <input
                                                type="radio"
                                                name="contactMethod"
                                                value={method}
                                                checked={
                                                    formData.contactMethod === method
                                                }
                                                onChange={handleChange}
                                                required
                                            />

                                            <span>{method}</span>

                                        </label>

                                    ))}

                                </fieldset>

                                {formData.contactMethod !== 'Email' && (

                                    <div className="contact-field">

                                        <label htmlFor="phone">
                                            Contact number *
                                        </label>

                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="e.g. +27 82 123 4567"
                                            autoComplete="tel"
                                            maxLength={25}
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />

                                        <p className="contact-help">
                                            Please include your country code
                                            where applicable.
                                        </p>

                                    </div>

                                )}

                                <div className="contact-field">

                                    <label htmlFor="additionalInfo">
                                        Additional information (optional)
                                    </label>

                                    <textarea
                                        id="additionalInfo"
                                        name="additionalInfo"
                                        rows={4}
                                        maxLength={3000}
                                        placeholder="Is there anything else you'd like us to know?"
                                        value={formData.additionalInfo}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="contact-actions">

                                    <button
                                        type="button"
                                        className="contact-button contact-button-outline"
                                        onClick={handleBack}
                                    >
                                        ← Back
                                    </button>

                                    <button
                                        type="submit"
                                        className="contact-button"
                                    >
                                        Review My Enquiry →
                                    </button>

                                </div>

                            </form>

                        </>

                    )}

                    {/* ==================================
                        STEP 3 - REVIEW AND SUBMIT
                        ================================== */}

                    {!submissionSuccess && step === 3 && (

                        <div className="contact-review">

                            <h2>
                                Let's bring your idea to life.
                            </h2>

                            <p className="contact-intro">
                                Please review your information
                                and make sure everything is correct
                                before submitting your enquiry.
                            </p>

                            <div className="contact-review-section">

                                <div className="contact-review-heading">

                                    <h3>Project details</h3>

                                    <button
                                        type="button"
                                        className="contact-edit"
                                        onClick={() => goToStep(1)}
                                        disabled={isSubmitting}
                                    >
                                        Edit
                                    </button>

                                </div>

                                <dl>

                                    {projectDetails.map(([label, value]) => (

                                        <div
                                            className="contact-review-item"
                                            key={label}
                                        >

                                            <dt>{label}</dt>

                                            <dd>
                                                {value.trim() || 'Not provided'}
                                            </dd>

                                        </div>

                                    ))}

                                </dl>

                            </div>

                            <div className="contact-review-section">

                                <div className="contact-review-heading">

                                    <h3>Project preferences</h3>

                                    <button
                                        type="button"
                                        className="contact-edit"
                                        onClick={() => goToStep(2)}
                                        disabled={isSubmitting}
                                    >
                                        Edit
                                    </button>

                                </div>

                                <dl>

                                    {projectPreferences.map(([label, value]) => (

                                        <div
                                            className="contact-review-item"
                                            key={label}
                                        >

                                            <dt>{label}</dt>

                                            <dd>
                                                {value.trim() || 'Not specified'}
                                            </dd>

                                        </div>

                                    ))}

                                </dl>

                            </div>

                            {/* ==================================
                                INFORMATION HANDLING NOTICE
                                ================================== */}

                            <div className="contact-privacy">

                                <strong>
                                    Your information
                                </strong>

                                <p>
                                    By submitting this enquiry, you are
                                    sharing your contact and project
                                    information with VFO_DEV for the
                                    purpose of reviewing your requirements
                                    and contacting you about your project.
                                    Your enquiry is transmitted through
                                    our email service provider.
                                </p>

                                <p>
                                    Please do not include passwords,
                                    payment details or other sensitive
                                    information.
                                </p>

                                <p>
                                    For more information about how we handle
                                    and protect your personal information,
                                    please read our{' '}
                                    <button
                                        type="button"
                                        className="contact-privacy-link"
                                        onClick={openPrivacyPolicy}
                                    >
                                        Privacy Policy
                                    </button>.
                                </p>

                            </div>

                            {/* Submission error */}

                            {submissionError && (

                                <div
                                    className="contact-error"
                                    role="alert"
                                >

                                    <h3>
                                        Something didn't go as planned.
                                    </h3>

                                    <p>{submissionError}</p>

                                    <p>
                                        Your information is still available.
                                        You don't need to complete the form again.
                                    </p>

                                    <a href={`mailto:${CONTACT_DETAILS.email}`}>
                                        Contact us directly by email
                                    </a>

                                </div>

                            )}

                            {/* Submission buttons */}

                            <div className="contact-actions">

                                <button
                                    type="button"
                                    className="contact-button contact-button-outline"
                                    onClick={handleBack}
                                    disabled={isSubmitting}
                                >
                                    ← Back
                                </button>

                                <button
                                    type="button"
                                    className="contact-button"
                                    onClick={handleSubmitEnquiry}
                                    disabled={isSubmitting}
                                >

                                    {isSubmitting ? (

                                        <span className="contact-loading">

                                            <span
                                                className="contact-spinner"
                                                aria-hidden="true"
                                            />

                                            Submitting...

                                        </span>

                                    ) : submissionError ? (

                                        'Try Again →'

                                    ) : (

                                        'Submit Enquiry →'

                                    )}

                                </button>

                            </div>

                            {isSubmitting && (

                                <p
                                    className="contact-review-notice"
                                    role="status"
                                >
                                    We're processing your project enquiry.
                                    Please keep this page open.
                                </p>

                            )}

                        </div>

                    )}

                    {/* ==================================
                        SUCCESS CONFIRMATION
                        ================================== */}

                    {submissionSuccess && (

                        <div
                            className="contact-success"
                            role="status"
                        >

                            <div
                                className="contact-success-icon"
                                aria-hidden="true"
                            >
                                ✓
                            </div>

                            <span className="contact-success-eyebrow">
                                ENQUIRY SUBMITTED SUCCESSFULLY
                            </span>

                            <h2>Your vision starts here.</h2>

                            <p>
                                Thank you for choosing to share
                                your idea with VFO_DEV.
                            </p>

                            <p>
                                Your enquiry has been accepted by
                                our submission service. Our team will
                                review your information and get in touch
                                through your preferred communication method
                                to discuss the next steps.
                            </p>

                            <div className="contact-success-message">

                                Great things begin with a simple
                                conversation.

                            </div>

                            <button
                                type="button"
                                className="contact-button"
                                onClick={handleReset}
                            >
                                Start Another Enquiry →
                            </button>

                            <p className="contact-success-slogan">
                                You envision it.
                                We bring it to life.
                            </p>

                        </div>

                    )}

                </div>

            </div>

            {/* ==================================
                CLOSING BRAND MESSAGE
                ================================== */}

            <p className="contact-slogan">
                You envision it. We bring it to life.
            </p>

            {/* ==================================
                PRIVACY POLICY MODAL
                ================================== */}

            <dialog
                ref={privacyDialogRef}
                className="contact-privacy-dialog"
                aria-label="VFO_DEV Privacy Policy"
            >

                <div className="contact-privacy-dialog-header">

                    <strong>VFO_DEV Privacy Policy</strong>

                    <button
                        type="button"
                        className="contact-privacy-close"
                        onClick={closePrivacyPolicy}
                        aria-label="Close Privacy Policy"
                        autoFocus
                    >
                        ×
                    </button>

                </div>

                <div className="contact-privacy-dialog-body">

                    <PrivacyPolicy
                        onContactClick={closePrivacyPolicy}
                        embedded
                    />

                </div>

                <div className="contact-privacy-dialog-footer">

                    <button
                        type="button"
                        className="contact-button"
                        onClick={closePrivacyPolicy}
                    >
                        Return to My Enquiry
                    </button>

                </div>

            </dialog>

        </section>

    );

}

export default Contact;