
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import {
    sendEnquiryEmail,
    isMailjetConfigured,
} from './mailjetService.js';

// ==========================================
// SERVER CONFIGURATION
// ==========================================

const app = express();
const PORT = 5000;

// ==========================================
// SECURITY AND MIDDLEWARE
// ==========================================

app.use(helmet());

app.use(express.json({
    limit: '50kb',
}));

// Limit excessive enquiry submissions

const enquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.',
    },
});

// ==========================================
// ENQUIRY VALIDATION
// ==========================================

const FIELD_LIMITS = {
    fullName: 120,
    email: 254,
    company: 200,
    service: 200,
    vision: 3000,
    project: 5000,
    budget: 150,
    timeline: 150,
    contactMethod: 30,
    phone: 25,
    additionalInfo: 3000,
};

function validateEnquiry(data) {

    if (
        !data ||
        typeof data !== 'object' ||
        Array.isArray(data)
    ) {
        return {
            valid: false,
            message: 'Invalid enquiry information.',
        };
    }

    const enquiry = {};

    // Accept only recognised form fields

    for (const [field, maxLength] of Object.entries(FIELD_LIMITS)) {

        const value = data[field] ?? '';

        if (typeof value !== 'string') {
            return {
                valid: false,
                message: `Invalid value for ${field}.`,
            };
        }

        const cleanValue = value.trim();

        if (cleanValue.length > maxLength) {
            return {
                valid: false,
                message: `The ${field} field is too long.`,
            };
        }

        enquiry[field] = cleanValue;
    }

    // Check required fields

    const requiredFields = [
        'fullName',
        'email',
        'service',
        'contactMethod',
    ];

    const missingFields = requiredFields.filter(
        (field) => !enquiry[field]
    );

    if (missingFields.length > 0) {
        return {
            valid: false,
            message: 'Please complete all required fields.',
            missingFields,
        };
    }

    // Validate email address

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(enquiry.email)) {
        return {
            valid: false,
            message: 'Please provide a valid email address.',
        };
    }

    // Validate contact method

    const allowedContactMethods = [
        'Email',
        'Phone call',
        'WhatsApp',
    ];

    if (!allowedContactMethods.includes(enquiry.contactMethod)) {
        return {
            valid: false,
            message: 'Invalid contact method.',
        };
    }

    // Validate conditional phone number

    if (enquiry.contactMethod !== 'Email') {

        const phone = enquiry.phone;

        const digitCount =
            phone.replace(/\D/g, '').length;

        if (
            !/^\+?[\d\s().-]+$/.test(phone) ||
            digitCount < 7 ||
            digitCount > 15
        ) {
            return {
                valid: false,
                message: 'Please provide a valid contact number.',
            };
        }

    } else {

        // Do not retain an unnecessary phone number

        enquiry.phone = '';

    }

    return {
        valid: true,
        enquiry,
    };
}

// ==========================================
// SERVER HEALTH CHECK
// ==========================================

app.get('/api/health', (req, res) => {

    res.status(200).json({
        success: true,
        service: 'VFO_DEV Enquiry API',
        status: 'Operational',
        emailConfigured: isMailjetConfigured(),
    });

});

// ==========================================
// PROJECT ENQUIRY ENDPOINT
// ==========================================

app.post('/api/enquiries', enquiryLimiter, async (req, res) => {

    // Validate submitted information

    const validation = validateEnquiry(req.body);

    if (!validation.valid) {

        return res.status(400).json({
            success: false,
            message: validation.message,
            ...(validation.missingFields && {
                missingFields: validation.missingFields,
            }),
        });

    }

    // Check whether Mailjet is configured

    if (!isMailjetConfigured()) {

        return res.status(503).json({
            success: false,
            message:
                'Online enquiry submission is temporarily unavailable. Please contact us directly by email.',
        });

    }

    try {

        // Submit enquiry through Mailjet

        const result = await sendEnquiryEmail(
            validation.enquiry
        );

        if (!result.success) {
            throw new Error('Email submission failed.');
        }

        // Confirm that Mailjet accepted the enquiry

        return res.status(200).json({
            success: true,
            message:
                'Your enquiry has been submitted successfully.',
        });

    } catch {

        // Do not expose confidential error information

        return res.status(502).json({
            success: false,
            message:
                'We could not confirm your enquiry submission. Please try again or contact us directly.',
        });

    }

});

// ==========================================
// ERROR HANDLING
// ==========================================

app.use((error, req, res, next) => {

    if (res.headersSent) {
        return next(error);
    }

    if (error.type === 'entity.too.large') {

        return res.status(413).json({
            success: false,
            message: 'The submitted enquiry is too large.',
        });

    }

    if (error.type === 'entity.parse.failed') {

        return res.status(400).json({
            success: false,
            message: 'Invalid request format.',
        });

    }

    console.error('An unexpected server error occurred.');

    return res.status(500).json({
        success: false,
        message: 'An unexpected error occurred.',
    });

});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, 'localhost', () => {

    console.log('====================================');
    console.log(' VFO_DEV BACKEND SERVER');
    console.log('====================================');
    console.log(` Server: http://localhost:${PORT}`);
    console.log(' Status: Operational');

    console.log(
        ` Email delivery: ${
            isMailjetConfigured()
                ? 'Configured'
                : 'Not configured'
        }`
    );

    console.log('====================================');

});
