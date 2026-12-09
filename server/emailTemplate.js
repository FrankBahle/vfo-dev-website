
// ==========================================
// VFO_DEV - PROJECT ENQUIRY EMAIL TEMPLATE
// ==========================================

// Protect the HTML template from unsafe user input

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Format optional information

function formatValue(value) {
    const text = String(value ?? '').trim();

    return text || 'Not provided';
}

// Generate individual information rows

function createRow(label, value) {
    return `
        <tr>
            <td style="
                padding: 14px 0;
                border-bottom: 1px solid #dce3de;
            ">
                <div style="
                    color: #1b4d2e;
                    font-size: 13px;
                    font-weight: 600;
                    margin-bottom: 6px;
                ">
                    ${escapeHtml(label)}
                </div>

                <div style="
                    color: #111111;
                    font-size: 15px;
                    line-height: 1.6;
                    overflow-wrap: anywhere;
                    white-space: pre-wrap;
                ">${escapeHtml(formatValue(value))}</div>
            </td>
        </tr>
    `;
}

// Generate an email section

function createSection(title, fields) {
    return `
        <table
            width="100%"
            cellpadding="0"
            cellspacing="0"
            style="
                background-color: #f4f6f4;
                border: 1px solid #dce3de;
                border-radius: 14px;
                margin-bottom: 24px;
            "
        >
            <tr>
                <td style="padding: 24px;">

                    <h2 style="
                        color: #1b4d2e;
                        font-size: 19px;
                        margin: 0 0 12px;
                    ">
                        ${escapeHtml(title)}
                    </h2>

                    <table
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                    >
                        ${fields.map(([label, value]) =>
                            createRow(label, value)
                        ).join('')}
                    </table>

                </td>
            </tr>
        </table>
    `;
}

// ==========================================
// MAIN EMAIL TEMPLATE
// ==========================================

export function createEnquiryEmail(enquiry) {

    const submittedAt = new Intl.DateTimeFormat(
        'en-ZA',
        {
            dateStyle: 'long',
            timeStyle: 'short',
            timeZone: 'Africa/Johannesburg',
        }
    ).format(new Date());

    // Client information

    const clientFields = [
        ['Full name', enquiry.fullName],
        ['Email address', enquiry.email],
        ['Company name', enquiry.company],
    ];

    // Project details

    const projectFields = [
        ['Selected service', enquiry.service],
        ['Project vision', enquiry.vision],
        ['Project description', enquiry.project],
    ];

    // Project preferences

    const preferenceFields = [
        ['Estimated budget', enquiry.budget],
        ['Project timeline', enquiry.timeline],
        ['Preferred contact method', enquiry.contactMethod],

        ...(enquiry.contactMethod !== 'Email'
            ? [['Contact number', enquiry.phone]]
            : []),

        ['Additional information', enquiry.additionalInfo],
    ];

    // ======================================
    // EMAIL SUBJECT
    // ======================================

    const safeName = formatValue(enquiry.fullName)
        .replace(/[\r\n]+/g, ' ')
        .slice(0, 120);

    const subject =
        `New Project Enquiry - ${safeName}`;

    // ======================================
    // HTML EMAIL
    // ======================================

    const html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            >
            <title>New VFO_DEV Project Enquiry</title>
        </head>

        <body style="
            margin: 0;
            padding: 24px 12px;
            background-color: #f4f6f4;
            font-family: Arial, Helvetica, sans-serif;
            color: #111111;
        ">

            <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="
                    max-width: 680px;
                    margin: 0 auto;
                    background-color: #ffffff;
                    border: 1px solid #dce3de;
                "
            >

                <!-- EMAIL HEADER -->

                <tr>
                    <td style="
                        background-color: #1b4d2e;
                        padding: 40px 24px;
                        text-align: center;
                        color: #ffffff;
                    ">

                        <h1 style="
                            font-size: 34px;
                            margin: 0 0 12px;
                            color: #ffffff;
                        ">
                            VFO_DEV
                        </h1>

                        <p style="
                            color: #c5dfcd;
                            font-size: 12px;
                            letter-spacing: 2px;
                            margin: 0 0 16px;
                        ">
                            NEW PROJECT ENQUIRY
                        </p>

                        <p style="
                            font-size: 16px;
                            margin: 0;
                            color: #ffffff;
                        ">
                            Another idea. Another possibility.
                        </p>

                    </td>
                </tr>

                <!-- EMAIL CONTENT -->

                <tr>
                    <td style="padding: 28px 24px;">

                        <h2 style="
                            color: #1b4d2e;
                            font-size: 22px;
                            margin: 0 0 16px;
                        ">
                            Hello VFO_DEV Team,
                        </h2>

                        <p style="
                            font-size: 15px;
                            line-height: 1.7;
                            margin: 0 0 16px;
                        ">
                            A prospective client has submitted
                            a new project enquiry through our
                            website. Please find their information
                            and project preferences below.
                        </p>

                        <p style="
                            color: #666666;
                            font-size: 12px;
                            margin: 0 0 28px;
                        ">
                            Submitted: ${escapeHtml(submittedAt)} SAST
                        </p>

                        ${createSection(
                            '01. Client information',
                            clientFields
                        )}

                        ${createSection(
                            '02. Project details',
                            projectFields
                        )}

                        ${createSection(
                            '03. Project preferences',
                            preferenceFields
                        )}

                        <!-- NEXT STEPS -->

                        <div style="
                            background-color: #f4f6f4;
                            border-left: 4px solid #1b4d2e;
                            padding: 20px;
                            margin-bottom: 24px;
                        ">

                            <h3 style="
                                color: #1b4d2e;
                                margin: 0 0 10px;
                            ">
                                Next steps
                            </h3>

                            <p style="
                                font-size: 14px;
                                line-height: 1.7;
                                margin: 0;
                            ">
                                Review the client's requirements,
                                determine the appropriate solution
                                and contact the client through their
                                preferred communication method to
                                discuss the project.
                            </p>

                        </div>

                        <div style="
                            text-align: center;
                            padding: 10px 0 20px;
                        ">

                            <a
                                href="mailto:${encodeURIComponent(
                                    String(enquiry.email ?? '').trim()
                                )}?subject=Your%20VFO_DEV%20Project%20Enquiry"
                                style="
                                    display: inline-block;
                                    background-color: #1b4d2e;
                                    color: #ffffff;
                                    text-decoration: none;
                                    padding: 14px 28px;
                                    border-radius: 999px;
                                    font-size: 15px;
                                    font-weight: 600;
                                "
                            >
                                Respond to Client
                            </a>

                        </div>

                    </td>
                </tr>

                <!-- EMAIL FOOTER -->

                <tr>
                    <td style="
                        background-color: #1b4d2e;
                        padding: 28px 20px;
                        text-align: center;
                        color: #ffffff;
                    ">

                        <p style="
                            font-size: 16px;
                            font-weight: 600;
                            margin: 0 0 12px;
                        ">
                            You envision it.
                            We bring it to life.
                        </p>

                        <p style="
                            color: #c5dfcd;
                            font-size: 12px;
                            margin: 0 0 8px;
                        ">
                            VFO_DEV | Automated Project Enquiry System
                        </p>

                        <p style="
                            color: #c5dfcd;
                            font-size: 12px;
                            margin: 0;
                        ">
                            vfo.dev.org@gmail.com
                        </p>

                    </td>
                </tr>

            </table>

        </body>
        </html>
    `;

    // ======================================
    // PLAIN-TEXT EMAIL FALLBACK
    // ======================================

    const formatSection = (title, fields) => {
        return [
            title,
            '--------------------------------',
            ...fields.map(
                ([label, value]) =>
                    `${label}: ${formatValue(value)}`
            ),
        ].join('\n');
    };

    const text = [
        'VFO_DEV - NEW PROJECT ENQUIRY',
        'Another idea. Another possibility.',
        '',
        `Submitted: ${submittedAt} SAST`,
        '',
        formatSection(
            '01. CLIENT INFORMATION',
            clientFields
        ),
        '',
        formatSection(
            '02. PROJECT DETAILS',
            projectFields
        ),
        '',
        formatSection(
            '03. PROJECT PREFERENCES',
            preferenceFields
        ),
        '',
        'NEXT STEPS',
        'Review the enquiry and contact the client.',
        '',
        'You envision it. We bring it to life.',
        'VFO_DEV',
        'vfo.dev.org@gmail.com',
    ].join('\n');

    return {
        subject,
        html,
        text,
    };
}