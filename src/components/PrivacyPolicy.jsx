
import { CONTACT_DETAILS } from '../config/contactDetails';
import './PrivacyPolicy.css';

const POLICY_SECTIONS = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'information', title: 'Information we collect' },
    { id: 'purpose', title: 'How we use your information' },
    { id: 'sharing', title: 'Third-party service providers' },
    { id: 'transfers', title: 'International data transfers' },
    { id: 'retention', title: 'Information retention' },
    { id: 'security', title: 'Information security' },
    { id: 'cookies', title: 'Cookies and website technologies' },
    { id: 'rights', title: 'Your privacy rights' },
    { id: 'external', title: 'External links' },
    { id: 'changes', title: 'Changes to this policy' },
    { id: 'contact', title: 'Contact and complaints' },
];

function PrivacyPolicy({ onContactClick }) {
    return (
        <main className="privacy-page">

            {/* Privacy Policy Hero */}

            <section className="privacy-hero">

                <div className="privacy-hero-content">

                    <div className="privacy-hero-text">

                        <span className="privacy-eyebrow">
                            YOUR PRIVACY MATTERS
                        </span>

                        <h1>Privacy Policy</h1>

                        <p>
                            Your ideas. Your information. Your privacy.
                            We are committed to respecting and protecting them.
                        </p>

                    </div>

                    <div
                        className="privacy-hero-graphic"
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
                                r="46"
                                stroke="rgba(255,255,255,0.35)"
                                strokeWidth="1.5"
                                strokeDasharray="4 5"
                            />

                            <path
                                d="M60 24 L88 36 V59
                                   C88 77 75 89 60 96
                                   C45 89 32 77 32 59 V36 Z"
                                fill="rgba(27,77,46,0.45)"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinejoin="round"
                            />

                            <path
                                d="M47 59 L56 68 L75 47"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                </div>

            </section>

            <div className="privacy-body">

                <p className="privacy-updated">
                    Last updated: 10 December 2026
                </p>

                {/* Table of Contents */}

                <nav
                    className="privacy-contents"
                    aria-label="Privacy policy contents"
                >
                    <h2>Contents</h2>

                    <ol>
                        {POLICY_SECTIONS.map((section) => (
                            <li key={section.id}>
                                <a href={`#privacy-${section.id}`}>
                                    {section.title}
                                </a>
                            </li>
                        ))}
                    </ol>

                </nav>

                {/* Introduction */}

                <section
                    id="privacy-introduction"
                    className="privacy-section"
                >
                    <h2>1. Introduction</h2>

                    <p>
                        VFO_DEV respects your privacy and recognises
                        the importance of protecting personal information.
                    </p>

                    <p>
                        This Privacy Policy explains how we handle
                        personal information when you visit our website,
                        submit a project enquiry or communicate with our team.
                    </p>

                    <p>
                        Our approach to information protection is guided
                        by the Protection of Personal Information Act,
                        4 of 2013 (POPIA), of South Africa.
                    </p>

                </section>

                {/* Information Collection */}

                <section
                    id="privacy-information"
                    className="privacy-section"
                >
                    <h2>2. Information we collect</h2>

                    <p>
                        We collect information directly from you when
                        you complete our enquiry form or contact us.
                        This may include:
                    </p>

                    <ul>
                        <li>Full name and email address.</li>
                        <li>Company or organisation name.</li>
                        <li>Telephone number.</li>
                        <li>Preferred communication method.</li>
                        <li>Selected software development services.</li>
                        <li>Project ideas, descriptions and requirements.</li>
                        <li>Estimated budget and project timeline.</li>
                        <li>Additional information you choose to provide.</li>
                    </ul>

                    <p>
                        Technical information, including IP addresses
                        and request information, may also be processed
                        to operate and protect our website.
                    </p>

                    <p>
                        Submitting an enquiry is voluntary. However,
                        your name, email address, selected service and
                        any applicable contact number are needed to
                        process an enquiry through our online form.
                    </p>

                    <div className="privacy-notice">
                        <strong>Protect your sensitive information.</strong>

                        <p>
                            Please do not submit passwords, banking
                            information, identity documents or other
                            sensitive personal information through
                            our general enquiry form.
                        </p>
                    </div>

                </section>

                {/* Purpose of Processing */}

                <section
                    id="privacy-purpose"
                    className="privacy-section"
                >
                    <h2>3. How we use your information</h2>

                    <p>
                        We process personal information for purposes
                        associated with your enquiry and our business
                        operations, including:
                    </p>

                    <ul>
                        <li>Receiving and reviewing project enquiries.</li>
                        <li>Understanding your requirements and objectives.</li>
                        <li>Communicating through your preferred method.</li>
                        <li>Preparing quotations and project proposals.</li>
                        <li>Providing agreed software development services.</li>
                        <li>Maintaining relevant business communications.</li>
                        <li>Preventing misuse of our website.</li>
                        <li>Meeting applicable legal obligations.</li>
                    </ul>

                    <p>
                        Depending on the circumstances, we process
                        information to take steps towards an agreement
                        requested by you, fulfil contractual or legal
                        obligations, pursue lawful legitimate interests
                        or rely on consent where appropriate.
                    </p>

                    <p>
                        Submitting a project enquiry does not
                        automatically subscribe you to marketing
                        communications.
                    </p>

                </section>

                {/* Third-party Services */}

                <section
                    id="privacy-sharing"
                    className="privacy-section"
                >
                    <h2>4. Third-party service providers</h2>

                    <p>
                        We use external technology providers to support
                        the operation of our website and business
                        communications.
                    </p>

                    <h3>Mailjet</h3>

                    <p>
                        Our online enquiry system uses Mailjet to
                        transmit submitted enquiry information to
                        our business email inbox.
                    </p>

                    <p>
                        Information submitted through the form is
                        processed by Mailjet as part of this email
                        delivery service.
                    </p>

                    <a
                        href="https://www.mailjet.com/legal/privacy-policy/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Mailjet's Privacy Policy
                    </a>

                    <h3>Google and Gmail</h3>

                    <p>
                        We use Gmail to receive and manage business
                        enquiries and related communications.
                    </p>

                    <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Google's Privacy Policy
                    </a>

                    <h3>WhatsApp Business</h3>

                    <p>
                        If you choose to contact us through WhatsApp,
                        your communications are also subject to
                        WhatsApp's applicable privacy terms.
                    </p>

                    <a
                        href="https://www.whatsapp.com/legal/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View WhatsApp's Privacy Policy
                    </a>

                    <h3>Other disclosures</h3>

                    <p>
                        Information may be shared with authorised
                        team members, relevant technology providers
                        or authorities where necessary for lawful
                        business purposes or legal obligations.
                    </p>

                    <p>
                        We do not sell personal information.
                    </p>

                </section>

                {/* International Transfers */}

                <section
                    id="privacy-transfers"
                    className="privacy-section"
                >
                    <h2>5. International data transfers</h2>

                    <p>
                        Some of our technology providers operate
                        infrastructure outside South Africa.
                        Your information may therefore be processed
                        or stored in other countries.
                    </p>

                    <p>
                        Mailjet identifies the European Union as
                        the location of its personal data storage.
                        Other providers may operate across
                        multiple jurisdictions.
                    </p>

                    <p>
                        International transfers must be supported
                        by an applicable lawful basis and safeguards
                        consistent with section 72 of POPIA.
                    </p>

                </section>

                {/* Retention */}

                <section
                    id="privacy-retention"
                    className="privacy-section"
                >
                    <h2>6. Information retention</h2>

                    <p>
                        Our retention principle is to keep personal
                        information only for as long as reasonably
                        necessary for the purpose for which it
                        was collected.
                    </p>

                    <p>
                        Information may need to be retained for
                        ongoing project discussions, contractual
                        obligations, business records, dispute
                        resolution or applicable legal requirements.
                    </p>

                    <p>
                        You may contact us to request deletion
                        of your personal information, subject
                        to applicable legal requirements.
                    </p>

                </section>

                {/* Security */}

                <section
                    id="privacy-security"
                    className="privacy-section"
                >
                    <h2>7. Information security</h2>

                    <p>
                        We aim to protect personal information
                        against unauthorised access, disclosure,
                        alteration, loss and misuse.
                    </p>

                    <p>
                        Our enquiry system includes measures such as:
                    </p>

                    <ul>
                        <li>Server-side input validation.</li>
                        <li>Request rate limiting.</li>
                        <li>Server-side management of API credentials.</li>
                        <li>HTTP security headers.</li>
                    </ul>

                    <p>
                        No electronic communication or information
                        system is completely free from security risks.
                    </p>

                    <p>
                        Where a security compromise triggers
                        notification obligations under POPIA,
                        the relevant notification requirements apply.
                    </p>

                </section>

                {/* Cookies */}

                <section
                    id="privacy-cookies"
                    className="privacy-section"
                >
                    <h2>8. Cookies and website technologies</h2>

                    <p>
                        Our current enquiry form uses temporary
                        application state to manage information
                        while you complete the form.
                    </p>

                    <p>
                        Website infrastructure and external services
                        may use technical information or cookies
                        to operate their services.
                    </p>

                    <p>
                        This section will be updated if additional
                        analytics, advertising or tracking
                        technologies are introduced.
                    </p>

                </section>

                {/* Privacy Rights */}

                <section
                    id="privacy-rights"
                    className="privacy-section"
                >
                    <h2>9. Your privacy rights</h2>

                    <p>
                        Subject to applicable law, you have rights
                        relating to your personal information,
                        including the right to:
                    </p>

                    <ul>
                        <li>Request access to your personal information.</li>
                        <li>Request correction of inaccurate information.</li>
                        <li>Request deletion where legally applicable.</li>
                        <li>Object to certain processing activities.</li>
                        <li>Withdraw consent where processing relies on consent.</li>
                        <li>Lodge a complaint with the Information Regulator.</li>
                    </ul>

                    <p>
                        We may need to verify your identity before
                        responding to a request involving
                        personal information.
                    </p>

                </section>

                {/* External Links */}

                <section
                    id="privacy-external"
                    className="privacy-section"
                >
                    <h2>10. External links</h2>

                    <p>
                        Our website may contain links to external
                        websites and communication platforms.
                    </p>

                    <p>
                        External services operate under their own
                        privacy policies and terms. We encourage
                        you to review those policies before
                        providing personal information.
                    </p>

                </section>

                {/* Policy Changes */}

                <section
                    id="privacy-changes"
                    className="privacy-section"
                >
                    <h2>11. Changes to this policy</h2>

                    <p>
                        We may update this Privacy Policy as our
                        services, technologies, information handling
                        practices or legal obligations change.
                    </p>

                    <p>
                        The most recent revision date will appear
                        at the beginning of this policy.
                    </p>

                </section>

                {/* Privacy Contact */}

                <section
                    id="privacy-contact"
                    className="privacy-section"
                >
                    <h2>12. Contact and complaints</h2>

                    <p>
                        If you have questions about this policy,
                        our information handling practices or
                        your privacy rights, please contact us.
                    </p>

                    <div className="privacy-contact-card">

                        <h3>VFO_DEV</h3>

                        <p>Privacy enquiries</p>

                        <a href={`mailto:${CONTACT_DETAILS.email}`}>
                            {CONTACT_DETAILS.email}
                        </a>

                        <a href={`tel:${CONTACT_DETAILS.primaryPhone}`}>
                            {CONTACT_DETAILS.primaryPhone}
                        </a>

                        <p>South Africa</p>

                    </div>

                    <h3>Information Regulator of South Africa</h3>

                    <p>
                        You also have the right to lodge a complaint
                        with the Information Regulator regarding
                        the processing of your personal information.
                    </p>

                    <a href="mailto:POPIAComplaints@inforegulator.org.za">
                        POPIAComplaints@inforegulator.org.za
                    </a>

                    <p>
                        <a
                            href="https://inforegulator.org.za/complaints/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Information Regulator complaints
                        </a>
                    </p>

                </section>

                {/* Closing Message */}

                <div className="privacy-closing">

                    <h2>Built on trust.</h2>

                    <p>
                        Meaningful partnerships begin with
                        transparency, respect and communication.
                    </p>

                    <button
                        type="button"
                        className="privacy-contact-button"
                        onClick={onContactClick}
                    >
                        Contact Our Team →
                    </button>

                </div>

                <p className="privacy-slogan">
                    You envision it. We bring it to life.
                </p>

            </div>

        </main>
    );
}

export default PrivacyPolicy;
