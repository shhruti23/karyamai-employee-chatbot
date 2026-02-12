from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from pydantic import EmailStr
from typing import List
import os
from dotenv import load_dotenv

load_dotenv()

# Check if credentials exist to avoid errors during initialization if possible, 
# although ConnectionConfig might just validate on send or init.
# We will use a try-except block in the send function to be safe.

class EmailService:
    def __init__(self):
        self.enabled = False
        username = os.getenv("MAIL_USERNAME")
        password = os.getenv("MAIL_PASSWORD")
        if username and password:
            self.enabled = True
            print(f"📧 Email Service enabled for {username}")
            self.conf = ConnectionConfig(
                MAIL_USERNAME = username,
                MAIL_PASSWORD = password,
                MAIL_FROM = os.getenv("MAIL_FROM", "noreply@karyam.ai"),
                MAIL_PORT = int(os.getenv("MAIL_PORT", 587)),
                MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com"),
                MAIL_STARTTLS = True,
                MAIL_SSL_TLS = False,
                USE_CREDENTIALS = True,
                VALIDATE_CERTS = True
            )
        else:
            print("⚠️ Email Service DISABLED: MAIL_USERNAME or MAIL_PASSWORD missing in environment")

    async def send_confirmation_email(self, email: List[EmailStr], name: str):
        if not self.enabled:
            print("Email credentials not found. Skipping confirmation email.")
            return

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%); padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">Karyam.ai</h1>
            </div>
            <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none;">
                <h3 style="color: #1f2937;">Hello {name},</h3>
                <p style="color: #4b5563; line-height: 1.6;">
                    Thank you for your interest in Karyam.ai! We have successfully received your inquiry.
                </p>
                <p style="color: #4b5563; line-height: 1.6;">
                    Our team is excited to show you how our AI-powered platform can revolutionize your workforce management, from HR and Finance to IT and Healthcare.
                </p>
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
                    <p style="margin: 0; color: #1f2937; font-weight: 600;">What happens next?</p>
                    <p style="margin: 5px 0 0; color: #4b5563; font-size: 0.9em;">
                        One of our solution experts will contact you within the next 24 hours to understand your specific needs and schedule a personalized demo.
                    </p>
                </div>
                <p style="color: #4b5563;">Best regards,<br>The Karyam.ai Team</p>
            </div>
            <div style="text-align: center; padding: 15px; color: #9ca3af; font-size: 0.8em;">
                &copy; {os.getenv("YEAR", "2024")} Karyam.ai. All rights reserved.
            </div>
        </div>
        """

        try:
            message = MessageSchema(
                subject="Thank you for contacting Karyam.ai",
                recipients=email,
                body=html,
                subtype=MessageType.html
            )

            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"Confirmation email sent to {email}")
        except Exception as e:
            print(f"Failed to send email: {str(e)}")

email_service = EmailService()
