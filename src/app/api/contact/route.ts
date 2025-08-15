import { Resend } from 'resend'
import { z } from 'zod'
import ContactFormEmail from '../../../emails/contact-form.tsx'

// Resend client is instantiated lazily inside the handler to avoid build-time env requirements

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  isUrgent: z.boolean().optional(),
  preferredContact: z.enum(['email', 'phone', 'either']).optional(),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    
    // Validate the request body
    const validationResult = contactSchema.safeParse(body)
    
    if (!validationResult.success) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Invalid form data',
          details: validationResult.error.issues
        }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const { name, email, phone, subject, message, isUrgent, preferredContact } = validationResult.data

    // Check for required environment variables
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured')
      return new Response(
        JSON.stringify({ success: false, error: 'Email service not configured' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const timestamp = new Date().toLocaleString('en-US', {
      timeZone: 'America/New_York',
      dateStyle: 'full',
      timeStyle: 'short'
    })

    // Determine priority based on urgency and content
    const urgentKeywords = ['crisis', 'emergency', 'urgent', 'suicide', 'harm', 'immediate']
    const containsUrgentContent = urgentKeywords.some(keyword => 
      subject.toLowerCase().includes(keyword) || message.toLowerCase().includes(keyword)
    )

    const priority = isUrgent || containsUrgentContent ? 'high' : 'normal'

    // Send email to Hue Medical team
    const resend = new Resend(process.env.RESEND_API_KEY || 'DUMMY')

    const emailResponse = await resend.emails.send({
      from: 'Hue Medical Contact Form <noreply@hue-medical.com>', // Update with your verified domain
      to: [process.env.CONTACT_EMAIL || 'contact@hue-medical.com'], // Update with your contact email
      cc: priority === 'high' ? [process.env.URGENT_CONTACT_EMAIL || 'urgent@hue-medical.com'] : undefined,
      subject: `${priority === 'high' ? '[URGENT] ' : ''}Contact Form: ${subject}`,
      react: ContactFormEmail({
        name,
        email,
        phone,
        subject,
        message,
        timestamp
      }),
      headers: {
        'X-Priority': priority === 'high' ? '1' : '3',
        'X-MSMail-Priority': priority === 'high' ? 'High' : 'Normal',
      },
      tags: [
        { name: 'source', value: 'contact-form' },
        { name: 'priority', value: priority },
        { name: 'preferredContact', value: preferredContact || 'email' }
      ]
    })

    if ((emailResponse as any).error) {
      console.error('Failed to send email:', (emailResponse as any).error)
      return new Response(
        JSON.stringify({ success: false, error: 'Failed to send message. Please try again.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Send auto-response to user
    try {
      await resend.emails.send({
        from: 'Hue Medical <noreply@hue-medical.com>',
        to: [email],
        subject: 'Thank you for contacting Hue Medical',
        html: `
          <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #2d4a37 0%, #4a6741 100%); padding: 24px; border-radius: 8px 8px 0 0;">
              <h1 style="color: #f0f4f0; margin: 0; font-size: 24px;">Thank you for reaching out 🌱</h1>
            </div>
            
            <div style="background: #ffffff; padding: 24px; border: 1px solid #e5e8e5; border-top: none; border-radius: 0 0 8px 8px;">
              <p style="color: #2d4a37; font-size: 18px; font-weight: 500;">Hi ${name},</p>
              
              <p style="color: #333333; line-height: 24px;">
                We've received your message and appreciate you taking the time to contact us. 
                ${priority === 'high' 
                  ? 'We understand this may be urgent, and our team will prioritize your request.' 
                  : 'Our team will review your message and respond as soon as possible.'
                }
              </p>
              
              ${priority === 'high' ? `
                <div style="background: #fef7f7; border: 1px solid #f56565; border-radius: 6px; padding: 16px; margin: 20px 0;">
                  <p style="color: #c53030; margin: 0; font-weight: 500;">If this is a mental health crisis:</p>
                  <ul style="color: #c53030; margin: 8px 0 0 0; padding-left: 20px;">
                    <li>Call 988 (Suicide & Crisis Lifeline) - available 24/7</li>
                    <li>Text "HOME" to 741741 (Crisis Text Line)</li>
                    <li>Call 911 for immediate emergency assistance</li>
                  </ul>
                </div>
              ` : ''}
              
              <div style="background: #f8faf8; border-radius: 6px; padding: 16px; margin: 20px 0;">
                <p style="color: #2d4a37; font-weight: 500; margin: 0 0 8px 0;">Your Message Details:</p>
                <p style="color: #333333; margin: 0;"><strong>Subject:</strong> ${subject}</p>
                ${preferredContact ? `<p style="color: #333333; margin: 8px 0 0 0;"><strong>Preferred Contact:</strong> ${preferredContact}</p>` : ''}
              </div>
              
              <p style="color: #333333; line-height: 24px;">
                <strong>Response Time:</strong> We typically respond to all inquiries within 24 hours during business days 
                ${priority === 'high' ? '(urgent matters within 4 hours)' : ''}.
              </p>
              
              <p style="color: #333333; line-height: 24px;">
                In the meantime, feel free to explore our resources or learn more about our services.
              </p>
              
              <p style="color: #666666; font-size: 14px; margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e8e5;">
                <strong>Hue Medical</strong> - Mental Health & Addiction Management<br>
                "There will be help along the way"
              </p>
            </div>
          </div>
        `,
        tags: [
          { name: 'type', value: 'auto-response' },
          { name: 'source', value: 'contact-form' }
        ]
      })
    } catch (autoResponseError) {
      // Log the error but don't fail the main request
      console.error('Failed to send auto-response:', autoResponseError)
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: priority === 'high' 
          ? 'Your urgent message has been sent and prioritized. Our team will respond as soon as possible.'
          : 'Your message has been sent successfully. We\'ll respond within 24 hours.',
        messageId: (emailResponse as any).data?.id,
        priority
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Contact form error:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'An unexpected error occurred. Please try again later.' 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}

export async function GET() {
  return new Response(
    JSON.stringify({ error: 'Method not allowed' }),
    { status: 405, headers: { 'Content-Type': 'application/json' } }
  )
}