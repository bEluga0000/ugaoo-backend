import nodemailer from 'nodemailer';
import { getLogger } from '../../config/logger';
import { getConfig } from '../../config/env';

const config = getConfig();

let transporter: nodemailer.Transporter | null = null;

export function initializeEmailClient(): void {
  transporter = nodemailer.createTransport({
    host: 'email-smtp.us-east-1.amazonaws.com',
    port: 587,
    secure: false,
    auth: {
      user: config.SES_AWS_ACCESS_KEY_ID,
      pass: config.SES_AWS_SECRET_ACCESS_KEY,
    },
  });

  const logger = getLogger();
  logger.info('Email client initialized');

}

export function getEmailClient(): nodemailer.Transporter {
  if (!transporter) {
    throw new Error('Email client not initialized. Call initializeEmailClient() first.');
  }
  return transporter;
}

export async function sendEmail(
  to: string,
  subject: string,
  html: string,
): Promise<void> {
  const client = getEmailClient();

  try {
    await client.sendMail({
      from: 'industreecollect@gmail.com',
      to,
      subject,
      html,
    });

    const logger = getLogger();

    logger.info({
      message: 'Email sent successfully',
      recipient: to,
      subject,
    });
  } catch (error) {
    const logger = getLogger();
    logger.error({
      message: 'Failed to send email',
      recipient: to,
      error: error instanceof Error ? error.message : String(error),
    });
    throw error;
  }
}