
// ==========================================
// VFO_DEV - FRONTEND ENQUIRY SERVICE
// ==========================================

const ENQUIRY_ENDPOINT = '/api/enquiries';

// ==========================================
// SUBMIT PROJECT ENQUIRY
// ==========================================

export async function submitEnquiry(formData) {

    let response;

    // Send enquiry information to the backend

    try {

        response = await fetch(ENQUIRY_ENDPOINT, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
            },

            body: JSON.stringify(formData),

        });

    } catch {

        throw new Error(
            'Unable to connect to our enquiry service. ' +
            'Please check your connection and try again.'
        );

    }

    // Read the backend response

    let result;

    try {

        result = await response.json();

    } catch {

        throw new Error(
            'We could not confirm your enquiry submission. ' +
            'Please try again or contact us directly.'
        );

    }

    // Check whether the submission was successful

    if (!response.ok || result?.success !== true) {

        throw new Error(
            result?.message ||
            'Unable to submit your enquiry. Please try again.'
        );

    }

    // Return the successful response

    return result;

}
