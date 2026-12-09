
import Mailjet from 'node-mailjet';
import dotenv from 'dotenv';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { createEnquiryEmail } from './emailTemplate.js';

// ==========================================
// LOAD ENVIRONMENT VARIABLES
// ==========================================

dotenv.config({
    path: fileURLToPath(
        new URL('./.env', import.meta.url)
    ),
});

// ==========================================
// MAILJET CONFIGURATION
// ==========================================

function getMailjetConfig() {

    const config = {
        apiKey: process.env.MAILJET_API_KEY,
        secretKey: process.env.MAILJET_SECRET_KEY,
        senderEmail: process.env.MAILJET_SENDER_EMAIL,
        recipientEmail:
            process.env.ENQUIRY_RECIPIENT_EMAIL ||
            'vfo.dev.org@gmail.com',
    };

    const requiredVariables = [
        'MAILJET_API_KEY',
        'MAILJET_SECRET_KEY',
        'MAILJET_SENDER_EMAIL',
    ];

    const missingVariables = requiredVariables.filter(
        (variable) => !process.env[variable]?.trim()
    );

    if (missingVariables.length > 0) {

        throw new Error(
            'Missing Mailjet configuration: ' +
            missingVariables.join(', ')
        );

    }

    return config;
}

// ==========================================
// CHECK MAILJET CONFIGURATION
// ==========================================

export function isMailjetConfigured() {

    return Boolean(
        process.env.MAILJET_API_KEY?.trim() &&
        process.env.MAILJET_SECRET_KEY?.trim() &&
        process.env.MAILJET_SENDER_EMAIL?.trim()
    );

}

// ==========================================
// SEND PROJECT ENQUIRY
// ==========================================

export async function sendEnquiryEmail(enquiry) {

    const config = getMailjetConfig();

    // Connect securely to Mailjet

    const mailjet = Mailjet.apiConnect(
        config.apiKey,
        config.secretKey
    );

    // Generate the branded email

    const email = createEnquiryEmail(enquiry);

    // Prepare the Mailjet request

    const message = {
        Messages: [
            {
                From: {
                    Email: config.senderEmail,
                    Name: 'VFO_DEV Enquiry System',
                },

                To: [
                    {
                        Email: config.recipientEmail,
                        Name: 'VFO_DEV Team',
                    },
                ],

                ReplyTo: {
                    Email: enquiry.email.trim(),
                },

                Subject: email.subject,

                TextPart: email.text,

                HTMLPart: email.html,

                TrackOpens: 'disabled',

                TrackClicks: 'disabled',
            },
        ],
    };

    // Send the enquiry

    try {

        const response = await mailjet
            .post('send', {
                version: 'v3.1',
            })
            .request(message);

        const result = response.body?.Messages?.[0];

        // Confirm Mailjet accepted the message

        if (result?.Status !== 'success') {

            throw new Error(
                'Mailjet did not accept the enquiry email.'
            );

        }

        return {
            success: true,
            messageId:
                result.To?.[0]?.MessageUUID || null,
        };

    } catch (error) {

        // Avoid logging credentials or client information

        console.error('Mailjet submission failed.', {
            statusCode:
                error.statusCode ||
                error.status ||
                'Unknown',
        });

        throw new Error(
            'Unable to confirm email submission.',
            { cause: error }
        );

    }

}