import emailjs from '@emailjs/browser';

// Initialize EmailJS with your public key
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "your-public-key");

interface EmailData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export const sendEmail = async (data: EmailData): Promise<void> => {
  try {
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject || "Portfolio Contact Form",
      message: data.message,
      to_email: "alex.johnson@example.com", // Replace with your email
    };

    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID || "default_service",
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "default_template",
      templateParams
    );
  } catch (error) {
    console.error("Failed to send email:", error);
    throw new Error("Failed to send email. Please try again later.");
  }
};
