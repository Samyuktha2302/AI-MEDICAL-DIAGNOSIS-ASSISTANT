// Email service for appointment confirmations
export interface EmailData {
  to: string;
  subject: string;
  html: string;
  appointmentDetails: {
    date: string;
    time: string;
    type: string;
    doctorName?: string;
    patientName?: string;
  };
}

class EmailService {
  async sendAppointmentConfirmation(emailData: EmailData): Promise<boolean> {
    try {
      // In a real application, this would call your backend API
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      return response.ok;
    } catch (error) {
      console.error('Email service error:', error);
      return false;
    }
  }

  generateAppointmentEmailHTML(appointmentDetails: EmailData['appointmentDetails']): string {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Appointment Confirmation</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #14B8A6; color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; background: #f9f9f9; }
            .appointment-details { background: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .footer { text-align: center; padding: 20px; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Appointment Confirmed</h1>
            </div>
            <div class="content">
              <p>Your telemedicine appointment has been successfully scheduled.</p>
              <div class="appointment-details">
                <h3>Appointment Details</h3>
                <p><strong>Date:</strong> ${appointmentDetails.date}</p>
                <p><strong>Time:</strong> ${appointmentDetails.time}</p>
                <p><strong>Type:</strong> ${appointmentDetails.type}</p>
                ${appointmentDetails.doctorName ? `<p><strong>Doctor:</strong> ${appointmentDetails.doctorName}</p>` : ''}
                ${appointmentDetails.patientName ? `<p><strong>Patient:</strong> ${appointmentDetails.patientName}</p>` : ''}
              </div>
              <p>Please join the consultation at the scheduled time. You'll receive a reminder 30 minutes before your appointment.</p>
            </div>
            <div class="footer">
              <p>Thank you for using our telemedicine platform!</p>
            </div>
          </div>
        </body>
      </html>
    `;
  }
}

export const emailService = new EmailService();