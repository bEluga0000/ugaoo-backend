// src/utils/emailTemplates/staffCreationEmailTemplate.ts

export interface StaffCreationEmailData {
    staffName: string
    username: string
    password: string
    crpId?: string | null
  }
  
  export function generateStaffCreationEmailHtml(data: StaffCreationEmailData): string {
    const { staffName, username, password, crpId } = data
  
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Staff Account Created</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            margin: 0;
            padding: 0;
            color: #333;
          }
          .container {
            max-width: 500px;
            margin: 20px auto;
            background-color: #ffffff;
            padding: 30px;
            border-radius: 4px;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          }
          .header {
            border-bottom: 2px solid #667eea;
            padding-bottom: 15px;
            margin-bottom: 20px;
          }
          .header h2 {
            margin: 0;
            color: #333;
            font-size: 18px;
          }
          .section {
            margin-bottom: 20px;
          }
          .label {
            font-weight: bold;
            color: #555;
            font-size: 13px;
            margin-bottom: 4px;
          }
          .value {
            background-color: #f9f9f9;
            padding: 8px 12px;
            border: 1px solid #ddd;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            color: #333;
            word-break: break-all;
          }
          .warning {
            background-color: #fff5e6;
            border-left: 3px solid #ff9800;
            padding: 12px;
            margin: 20px 0;
            font-size: 13px;
            line-height: 1.5;
          }
          .warning strong {
            color: #ff9800;
          }
          .footer {
            border-top: 1px solid #eee;
            padding-top: 15px;
            margin-top: 20px;
            font-size: 11px;
            color: #999;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>Staff Account Created</h2>
          </div>
  
          <div class="section">
            <div class="label">Staff Name</div>
            <div class="value">${staffName}</div>
          </div>
  
          <div class="section">
            <div class="label">Username</div>
            <div class="value">${username}</div>
          </div>
  
          <div class="section">
            <div class="label">Password</div>
            <div class="value">${password}</div>
          </div>
  
          ${
            crpId
              ? `
          <div class="section">
            <div class="label">CRP ID</div>
            <div class="value">${crpId}</div>
          </div>
          `
              : ''
          }
  
          <div class="warning">
            <strong>Important:</strong> This is a temporary password. User must change it on first login. Keep credentials secure.
          </div>
  
          <div class="section">
            <div class="label">Login URL</div>
            <div class="value">https://app.industree.org.in</div>
          </div>
  
          <div class="footer">
            <p>© ${new Date().getFullYear()} Industree. All rights reserved.</p>
            <p>For support: support@industree.org.in</p>
          </div>
        </div>
      </body>
      </html>
    `
  }
  