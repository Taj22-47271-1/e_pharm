import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  async sendOtp(email: string, otp: string) {
    try {
      const info = await this.transporter.sendMail({
        from: `"Pharmacy App" <${process.env.MAIL_USER}>`,
        to: email,
        subject: 'Password Reset OTP',
        html: `
          <h2>Password Reset OTP</h2>
          <p>Your OTP is:</p>
          <h1>${otp}</h1>
          <p>This OTP will expire in 5 minutes.</p>
        `,
      });

      console.log('OTP email sent:', info.messageId);
      console.log(`OTP sent to ${email}: ${otp}`);

      return info;
    } catch (error) {
      console.error('Email sending failed:', error);
      throw new InternalServerErrorException('Failed to send OTP email');
    }
  }

  async sendOrderConfirmation(email: string, fullName: string) {
    try {
      await this.transporter.sendMail({
        from: `"Pharmacy App" <${process.env.MAIL_USER}>`,
        to: email,
        subject: 'Order Confirmation',
        html: `
          <h2>Hello ${fullName}</h2>
          <p>Your order has been placed successfully.</p>
          <p>Thank you for shopping with us.</p>
        `,
      });
    } catch (error) {
      console.error('Order email sending failed:', error);
    }
  }
}