module.exports.generateInviteTemplate = (companyName, role, inviteLink, inviterName, expiresAt) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>You're Invited</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f4f6f8;font-family:Arial,sans-serif;">
    
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center" style="padding:40px 0;">
          
          <table width="600" cellpadding="0" cellspacing="0" 
                 style="background:#ffffff;border-radius:8px;padding:40px;">
            
            <!-- Header -->
            <tr>
              <td align="center" style="padding-bottom:20px;">
                <h2 style="margin:0;color:#111827;">
                  You're Invited to Join ${companyName}
                </h2>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="color:#374151;font-size:16px;line-height:1.6;">
                <p>Hello,</p>

                <p>
                  <strong>${inviterName}</strong> has invited you to join 
                  <strong>${companyName}</strong> as a 
                  <strong>${role}</strong>.
                </p>

                <p>
                  Click the button below to complete your registration:
                </p>
              </td>
            </tr>

            <!-- Button -->
            <tr>
              <td align="center" style="padding:30px 0;">
                <a href="${inviteLink}" 
                   style="background-color:#2563eb;
                          color:#ffffff;
                          padding:12px 24px;
                          text-decoration:none;
                          border-radius:6px;
                          font-size:16px;
                          display:inline-block;">
                  Complete Registration
                </a>
              </td>
            </tr>

            <!-- Expiry -->
            <tr>
              <td style="color:#6b7280;font-size:14px;">
                <p>
                  This invitation link will expire at ${new Date(expiresAt).toUTCString()}.
                </p>
                  <br/>
              If the button above does not work, copy and paste this link into your browser:
              <br/>
              <a href="${inviteLink}" style="color:#2563eb;">${inviteLink}</a>

                <p>
                  If you did not expect this invitation, you can safely ignore this email.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding-top:30px;color:#9ca3af;font-size:12px;">
                <p>
                  © ${new Date().getFullYear()} ${companyName}. All rights reserved.
                </p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};