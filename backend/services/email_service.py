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
                <p style="color: #4b5563; line-height: 1.6;">
                    If you feel like connecting on an immediate basis, please contact <a href="mailto:sales@karyam.ai" style="color: #4f46e5; text-decoration: none;">sales@karyam.ai</a>.
                </p>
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

    async def send_sales_notification(self, name: str, email: str, phone: str):
        if not self.enabled:
            print("Email credentials not found. Skipping sales notification.")
            return

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h3 style="color: #1f2937;">New Registration Alert</h3>
            <p style="color: #4b5563; line-height: 1.6;">
                <strong>{name}</strong> has just registered on the platform.
            </p>
             <p style="color: #4b5563; line-height: 1.6;">
                Details:
                <ul>
                    <li>Name: {name}</li>
                    <li>Email: {email}</li>
                    <li>Phone: {phone}</li>
                </ul>
            </p>
            <p style="color: #4b5563; line-height: 1.6;">
                Please check the excel sheet for more details.
            </p>
        </div>
        """

        try:
            # Send to sales@karyam.ai
            # Ensure sales@karyam.ai is in the recipients list properly
            recipients = ["sales@karyam.ai"]
            
            message = MessageSchema(
                subject=f"New Registration: {name}",
                recipients=recipients,
                body=html,
                subtype=MessageType.html
            )

            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"Sales notification sent for {name}")
        except Exception as e:
            print(f"Failed to send sales notification: {str(e)}")

    async def send_welcome_email(self, email: str, name: str, password: str):
        if not self.enabled:
            print("Email credentials not found. Skipping welcome email.")
            return

        login_url = f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/login"

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%); padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">Welcome to Karyam.ai</h1>
            </div>
            <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none;">
                <h3 style="color: #1f2937;">Hello {name},</h3>
                <p style="color: #4b5563; line-height: 1.6;">
                    Welcome to Karyam.ai! Your account has been successfully created.
                </p>
                <p style="color: #4b5563; line-height: 1.6;">
                    Here are your login credentials:
                </p>
                <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
                    <p style="margin: 5px 0; color: #1f2937;"><strong>Email:</strong> {email}</p>
                    <p style="margin: 5px 0; color: #1f2937;"><strong>Password:</strong> <span style="font-family: monospace; font-size: 1.1em; background: #e5e7eb; padding: 2px 6px; border-radius: 4px;">{password}</span></p>
                </div>
                <p style="color: #ef4444; font-weight: bold; text-align: center;">
                    Please log in and change your password immediately.
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{login_url}" style="background-color: #4f46e5; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Log In Now</a>
                </div>
                <p style="color: #4b5563; line-height: 1.6;">
                    If you have any questions, feel free to reply to this email.
                </p>
                <p style="color: #4b5563;">Best regards,<br>Aakif Khan<br>Deepsoft AI</p>
            </div>
        </div>
        """

        try:
            # Note: explicit sender support depends on version, using default config for safety unless requested otherwise
            # but we will put Aakif in the signature.
            message = MessageSchema(
                subject="Welcome to Karyam.ai - Account Credentials",
                recipients=[email],
                body=html,
                subtype=MessageType.html
            )
            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"Welcome email sent to {email}")
        except Exception as e:
            print(f"Failed to send welcome email: {str(e)}")

    async def send_reset_password_email(self, email: str, name: str, token: str):
        if not self.enabled:
            print("Email credentials not found. Skipping reset password email.")
            return

        reset_link = f"{os.getenv('FRONTEND_URL', 'http://localhost:3000')}/reset-password?token={token}"

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(90deg, #4f46e5 0%, #7c3aed 100%); padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">Password Reset Request</h1>
            </div>
            <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none;">
                <h3 style="color: #1f2937;">Hello {name},</h3>
                <p style="color: #4b5563; line-height: 1.6;">
                    We received a request to reset your password. Click the button below to create a new password.
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{reset_link}" style="background-color: #4f46e5; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Reset Password</a>
                </div>
                <p style="color: #6b7280; font-size: 0.9em; text-align: center;">
                    Or copy this link: <br>
                    <a href="{reset_link}" style="color: #4f46e5;">{reset_link}</a>
                </p>
                <p style="color: #4b5563; line-height: 1.6;">
                    This link will expire in 1 hour. If you did not request a password reset, you can safely ignore this email.
                </p>
            </div>
        </div>
        """

        try:
            message = MessageSchema(
                subject="Reset Your Password - Karyam.ai",
                recipients=[email],
                body=html,
                subtype=MessageType.html
            )
            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"Reset password email sent to {email}")
        except Exception as e:
            print(f"Failed to send reset password email: {str(e)}")

    async def send_manager_notification(self, manager_email: str, manager_name: str, new_user_name: str, new_user_role: str):
        if not self.enabled:
            print("Email credentials not found. Skipping manager notification.")
            return

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h3 style="color: #1f2937;">New Team Member Added</h3>
            <p style="color: #4b5563; line-height: 1.6;">
                Hello {manager_name},
            </p>
            <p style="color: #4b5563; line-height: 1.6;">
                A new team member, <strong>{new_user_name}</strong> ({new_user_role}), has been assigned to your team.
            </p>
            <p style="color: #4b5563; line-height: 1.6;">
                Please ensure you connect with them and help them get started.
            </p>
        </div>
        """

        try:
            message = MessageSchema(
                subject=f"New Team Member: {new_user_name}",
                recipients=[manager_email],
                body=html,
                subtype=MessageType.html
            )
            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"Manager notification sent to {manager_email}")
        except Exception as e:
            print(f"Failed to send manager notification: {str(e)}")

    async def send_hr_notification(self, hr_email: str, new_user_name: str, new_user_role: str, department: str):
        if not self.enabled:
            # Fallback for demo if credentials missing
            print(f"Email credentials not found. Would send HR notification to {hr_email} about {new_user_name}")
            return

        html = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h3 style="color: #1f2937;">New Employee Registration</h3>
            <p style="color: #4b5563; line-height: 1.6;">
                A new employee has been registered in the system.
            </p>
            <ul>
                <li><strong>Name:</strong> {new_user_name}</li>
                <li><strong>Role:</strong> {new_user_role}</li>
                <li><strong>Department:</strong> {department}</li>
            </ul>
            <p style="color: #4b5563; line-height: 1.6;">
                Please proceed with the onboarding process.
            </p>
        </div>
        """

        try:
            message = MessageSchema(
                subject=f"New Employee Registration: {new_user_name}",
                recipients=[hr_email],
                body=html,
                subtype=MessageType.html
            )
            fm = FastMail(self.conf)
            await fm.send_message(message)
            print(f"HR notification sent to {hr_email}")
        except Exception as e:
            print(f"Failed to send HR notification: {str(e)}")

email_service = EmailService()
