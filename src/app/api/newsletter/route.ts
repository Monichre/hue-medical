import { Resend } from 'resend'
import { z } from 'zod'
import NewsletterSignupEmail from '../../../emails/newsletter-signup.tsx'

// Resend client is instantiated lazily inside handlers to avoid build-time env requirements

const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  interests: z.array(z.string()).optional(),
  source: z.string().optional(), // Track where they signed up from
  isWaitlist: z.boolean().optional(), // Distinguish between newsletter and waitlist
})

// Simple in-memory storage for demo - replace with database in production
const subscribers = new Map<string, any>()

export async function POST(req: Request) {
  try {
    const body = await req.json()
    
    // Validate the request body
    const validationResult = newsletterSchema.safeParse(body)
    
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

    const { 
      email, 
      firstName, 
      lastName, 
      interests = [], 
      source = 'website',
      isWaitlist = false 
    } = validationResult.data

    // Check for required environment variables
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not configured')
      return new Response(
        JSON.stringify({ success: false, error: 'Newsletter service not configured' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Check if email already exists
    if (subscribers.has(email.toLowerCase())) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'You are already subscribed to our updates!',
          alreadySubscribed: true
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const timestamp = new Date().toISOString()
    
    // Store subscriber information
    const subscriberData = {
      email: email.toLowerCase(),
      firstName,
      lastName,
      interests,
      source,
      isWaitlist,
      subscribedAt: timestamp,
      status: 'active'
    }
    
    subscribers.set(email.toLowerCase(), subscriberData)

    // Send welcome email
    const resend = new Resend(process.env.RESEND_API_KEY || 'DUMMY')

    const emailResponse = await resend.emails.send({
      from: 'Hue Medical <noreply@hue-medical.com>', // Update with your verified domain
      to: [email],
      subject: isWaitlist 
        ? 'Welcome to the Hue Medical Waitlist 🌱' 
        : 'Welcome to Hue Medical Newsletter 🌱',
      react: NewsletterSignupEmail({
        email,
        firstName,
        interests,
        timestamp: new Date().toLocaleString('en-US', {
          timeZone: 'America/New_York',
          dateStyle: 'full',
          timeStyle: 'short'
        })
      }),
      tags: [
        { name: 'type', value: isWaitlist ? 'waitlist' : 'newsletter' },
        { name: 'source', value: source },
        ...(interests.length > 0 ? [{ name: 'interests', value: interests.join(',') }] : [])
      ]
    })

    if ((emailResponse as any).error) {
      console.error('Failed to send welcome email:', (emailResponse as any).error)
      // Remove from subscribers since email failed
      subscribers.delete(email.toLowerCase())
      return new Response(
        JSON.stringify({ success: false, error: 'Failed to send welcome email. Please try again.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    // Send notification to team
    try {
      const resend = new Resend(process.env.RESEND_API_KEY || 'DUMMY')
      const teamNotification = await resend.emails.send({
        from: 'Hue Medical Newsletter <noreply@hue-medical.com>',
        to: [process.env.NEWSLETTER_NOTIFICATION_EMAIL || 'team@hue-medical.com'],
        subject: `New ${isWaitlist ? 'Waitlist' : 'Newsletter'} Signup: ${firstName || 'Subscriber'}`,
        html: `
          <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #2d4a37;">New ${isWaitlist ? 'Waitlist' : 'Newsletter'} Signup</h2>
            
            <div style="background: #f8faf8; padding: 16px; border-radius: 6px; margin: 16px 0;">
              <p><strong>Email:</strong> ${email}</p>
              ${firstName ? `<p><strong>First Name:</strong> ${firstName}</p>` : ''}
              ${lastName ? `<p><strong>Last Name:</strong> ${lastName}</p>` : ''}
              <p><strong>Source:</strong> ${source}</p>
              <p><strong>Signed up:</strong> ${new Date().toLocaleString()}</p>
              ${interests.length > 0 ? `<p><strong>Interests:</strong> ${interests.join(', ')}</p>` : ''}
            </div>
            
            <p style="color: #666; font-size: 12px;">
              Total ${isWaitlist ? 'waitlist' : 'newsletter'} subscribers: ${subscribers.size}
            </p>
          </div>
        `,
        tags: [
          { name: 'type', value: 'team-notification' },
          { name: 'signup-type', value: isWaitlist ? 'waitlist' : 'newsletter' }
        ]
      })
    } catch (notificationError) {
      // Log but don't fail the request
      console.error('Failed to send team notification:', notificationError)
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: isWaitlist 
          ? 'You\'ve been added to our waitlist! We\'ll notify you when we launch.'
          : 'Welcome to Hue Medical! Check your email for a confirmation message.',
        messageId: (emailResponse as any).data?.id,
        subscriberCount: subscribers.size,
        isWaitlist
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    console.error('Newsletter signup error:', error)
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'An unexpected error occurred. Please try again later.' 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}

// GET endpoint to retrieve subscriber stats (for admin use)
export async function GET(req: Request) {
  const url = new URL(req.url)
  const adminKey = url.searchParams.get('key')
  
  // Simple auth check - replace with proper auth in production
  if (adminKey !== process.env.ADMIN_KEY) {
    return new Response(
      JSON.stringify({ error: 'Unauthorized' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    )
  }

  const newsletterSubscribers = Array.from(subscribers.values()).filter(s => !s.isWaitlist)
  const waitlistSubscribers = Array.from(subscribers.values()).filter(s => s.isWaitlist)
  
  const stats = {
    total: subscribers.size,
    newsletter: newsletterSubscribers.length,
    waitlist: waitlistSubscribers.length,
    recentSignups: Array.from(subscribers.values())
      .sort((a, b) => new Date(b.subscribedAt).getTime() - new Date(a.subscribedAt).getTime())
      .slice(0, 10),
    topInterests: getTopInterests(Array.from(subscribers.values())),
    signupSources: getSignupSources(Array.from(subscribers.values()))
  }

  return new Response(
    JSON.stringify(stats),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  )
}

function getTopInterests(subscribers: any[]): Record<string, number> {
  const interestCounts: Record<string, number> = {}
  
  subscribers.forEach(subscriber => {
    if (subscriber.interests) {
      subscriber.interests.forEach((interest: string) => {
        interestCounts[interest] = (interestCounts[interest] || 0) + 1
      })
    }
  })
  
  return Object.fromEntries(
    Object.entries(interestCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 10)
  )
}

function getSignupSources(subscribers: any[]): Record<string, number> {
  const sourceCounts: Record<string, number> = {}
  
  subscribers.forEach(subscriber => {
    const source = subscriber.source || 'unknown'
    sourceCounts[source] = (sourceCounts[source] || 0) + 1
  })
  
  return Object.fromEntries(
    Object.entries(sourceCounts)
      .sort(([,a], [,b]) => b - a)
  )
}