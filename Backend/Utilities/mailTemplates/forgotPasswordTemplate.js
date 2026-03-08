module.exports.forgotPasswordTemplate = (userName, setPasswordLink, expiryMinutes) => {
  return {
    subject: "Forgot Password link – Set Your Password",


    html: `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<title>Set Your Password</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center" style="padding:40px 0;">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:8px; padding:40px;">
          
          <tr>
            <td align="center" style="padding-bottom:20px;">
              <h2 style="margin:0; color:#333;">Welcome to DeskWerk 🚀</h2>
            </td>
          </tr>

          <tr>
            <td style="color:#555; font-size:15px; line-height:1.6;">
              Hi <strong>${userName}</strong>,<br/><br/>
              Please set your password using the secure link below.
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:30px 0;">
              <a href="${setPasswordLink}" 
                 style="background-color:#2563eb;
                        color:#ffffff;
                        text-decoration:none;
                        padding:14px 28px;
                        border-radius:6px;
                        font-weight:bold;
                        display:inline-block;">
                Set Your Password
              </a>
            </td>
          </tr>

          <tr>
            <td style="color:#777; font-size:14px; line-height:1.6;">
              This link will expire at <strong>${new Date(expiryMinutes).toUTCString()} </strong> for security reasons.
              <br/><br/>
              If the button above does not work, copy and paste this link into your browser:
              <br/>
              <a href="${setPasswordLink}" style="color:#2563eb;">${setPasswordLink}</a>
            </td>
          </tr>

          <tr>
            <td style="padding-top:30px; color:#999; font-size:12px; text-align:center;">
              If you did not request this account, you can safely ignore this email.
              <br/><br/>
              © ${new Date().getFullYear()} DeskWerk. All rights reserved.
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
  };
};