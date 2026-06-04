export interface ResetPasswordEmailData {
    username: string;
    newPassword: string;
    userFullName: string | null;
  }
  
  export function generateResetPasswordEmailHtml(data: ResetPasswordEmailData): string {
    const { username, newPassword, userFullName } = data;
    const userName = userFullName || username;
  
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
        <style>
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
  
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
            background-color: #f5f5f5;
            line-height: 1.6;
            color: #333;
          }
  
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
  
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #ffffff;
            padding: 40px 20px;
            text-align: center;
          }
  
          .header h1 {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 8px;
          }
  
          .content {
            padding: 40px 30px;
          }
  
          .greeting {
            font-size: 16px;
            margin-bottom: 24px;
            color: #333;
          }
  
          .greeting strong {
            color: #667eea;
          }
  
          .message {
            margin-bottom: 32px;
            font-size: 14px;
            line-height: 1.8;
            color: #666;
          }
  
          .password-section {
            background-color: #f9f9f9;
            border-left: 4px solid #667eea;
            padding: 20px;
            margin: 32px 0;
            border-radius: 4px;
          }
  
          .password-label {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #999;
            margin-bottom: 12px;
            font-weight: 600;
          }
  
          .password-value {
            font-size: 18px;
            font-family: 'Courier New', monospace;
            color: #333;
            background-color: #ffffff;
            padding: 12px 16px;
            border-radius: 4px;
            letter-spacing: 1px;
            word-break: break-all;
            font-weight: 600;
            text-align: center;
          }
  
          .warning {
            background-color: #fef3cd;
            border: 1px solid #ffc107;
            color: #856404;
            padding: 16px;
            border-radius: 4px;
            margin: 24px 0;
            font-size: 14px;
            line-height: 1.6;
          }
  
          .warning strong {
            color: #856404;
          }
  
          .cta-section {
            text-align: center;
            margin: 32px 0;
          }
  
          .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #ffffff;
            padding: 12px 32px;
            border-radius: 4px;
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
            transition: opacity 0.3s ease;
          }
  
          .cta-button:hover {
            opacity: 0.9;
          }
  
          .footer {
            background-color: #f5f5f5;
            padding: 20px 30px;
            border-top: 1px solid #eee;
            font-size: 12px;
            color: #999;
            text-align: center;
            line-height: 1.6;
          }
  
          .footer a {
            color: #667eea;
            text-decoration: none;
          }
  
          .footer a:hover {
            text-decoration: underline;
          }
  
          .support-info {
            margin-top: 16px;
            padding-top: 16px;
            border-top: 1px solid #eee;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- Header -->
          <div class="header">
            <h1>🔐 Password Reset</h1>
            <p>Your account password has been reset</p>
          </div>
  
          <!-- Content -->
          <div class="content">
            <div class="greeting">
              Hello <strong>${userName}</strong>,
            </div>
  
            <div class="message">
              <p>We received a password reset request for your account. A new temporary password has been generated for your login ID <strong>${username}</strong>.</p>
            </div>
  
            <!-- Password Section -->
            <div class="password-section">
              <div class="password-label">Your Temporary Password</div>
              <div class="password-value">${newPassword}</div>
            </div>
  
            <!-- Warning -->
            <div class="warning">
              <strong>⚠️ Important:</strong> Please change this temporary password on your first login for security reasons. Do not share this password with anyone.
            </div>
  
            <!-- Instructions -->
            <div class="message">
              <p><strong>Steps to login:</strong></p>
              <ol style="margin-left: 20px; margin-top: 12px;">
                <li>Go to the login page</li>
                <li>Enter your username: <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">${username}</code></li>
                <li>Enter the temporary password shown above</li>
                <li>Change your password immediately after logging in</li>
              </ol>
            </div>
  
            <!-- CTA -->
            <div class="cta-section">
              <a href="https://app.industree.org.in" class="cta-button">Go to Login</a>
            </div>
  
            <!-- Additional Message -->
            <div class="message" style="font-size: 13px; color: #999;">
              <p>If you did not request this password reset, please contact our support team immediately.</p>
            </div>
          </div>
  
          <!-- Footer -->
          <div class="footer">
            <p>© ${new Date().getFullYear()} Industree. All rights reserved.</p>
            <div class="support-info">
              <p>Need help? <a href="mailto:support@industree.org.in">Contact Support</a></p>
              <p>or call us at +91-XXXX-XXXXXX</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;
  }