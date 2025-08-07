import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Button,
  Hr,
  Preview,
  Font,
} from '@react-email/components'

interface NewsletterSignupEmailProps {
  email: string
  firstName?: string
  interests?: string[]
  timestamp: string
}

export default function NewsletterSignupEmail({
  email,
  firstName,
  interests = [],
  timestamp
}: NewsletterSignupEmailProps) {
  const name = firstName || 'there'
  
  return (
    <Html>
      <Head>
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Arial"
          webFont={{
            url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap',
            format: 'woff2'
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Welcome to Hue Medical - Your mental health journey starts here</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={h1}>Welcome to Hue Medical 🌱</Heading>
          </Section>
          
          <Section style={section}>
            <Text style={greeting}>Hi {name},</Text>
            
            <Text style={text}>
              Thank you for joining the Hue Medical community! We're excited to support you on your mental health and wellness journey.
            </Text>
            
            <Text style={text}>
              As someone who's interested in mental health and addiction management, you'll receive:
            </Text>
            
            <Section style={benefitsList}>
              <Text style={benefitItem}>✨ Evidence-based mental health tips and strategies</Text>
              <Text style={benefitItem}>🧠 Updates on new therapy techniques and treatments</Text>
              <Text style={benefitItem}>💪 Recovery success stories and inspiration</Text>
              <Text style={benefitItem}>🗓️ Early access to workshops and support groups</Text>
              <Text style={benefitItem}>📱 New features and platform updates</Text>
            </Section>
            
            {interests.length > 0 && (
              <>
                <Text style={text}>
                  We've noted your specific interests in: <strong>{interests.join(', ')}</strong>
                </Text>
                <Text style={text}>
                  We'll make sure to tailor our content to include information most relevant to these areas.
                </Text>
              </>
            )}
            
            <Text style={text}>
              If you're ready to take the next step, you can schedule a consultation or learn more about our services.
            </Text>
            
            <Section style={buttonContainer}>
              <Button style={button} href="https://hue-medical.vercel.app">
                Explore Our Services
              </Button>
            </Section>
            
            <Text style={text}>
              Remember, seeking help is a sign of strength. We're here to support you every step of the way.
            </Text>
          </Section>
          
          <Hr style={hr} />
          
          <Section style={footer}>
            <Text style={footerText}>
              You're receiving this email because you signed up for updates from Hue Medical.
            </Text>
            <Text style={footerText}>
              If you no longer wish to receive these emails, you can unsubscribe at any time.
            </Text>
            <Text style={footerText}>
              <strong>Hue Medical</strong> - Mental Health & Addiction Management<br />
              "There will be help along the way"
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const main = {
  backgroundColor: '#f8faf8',
  fontFamily: 'Inter, Arial, sans-serif',
}

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  maxWidth: '600px',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
}

const header = {
  padding: '32px 30px 24px',
  textAlign: 'center' as const,
  backgroundColor: 'linear-gradient(135deg, #2d4a37 0%, #4a6741 100%)',
  borderRadius: '8px 8px 0 0',
}

const h1 = {
  color: '#f0f4f0',
  fontSize: '28px',
  fontWeight: '600',
  margin: '0',
  textAlign: 'center' as const,
}

const section = {
  padding: '24px 30px 0',
}

const greeting = {
  color: '#2d4a37',
  fontSize: '18px',
  fontWeight: '500',
  margin: '0 0 20px 0',
}

const text = {
  color: '#333333',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0 0 16px 0',
}

const benefitsList = {
  margin: '20px 0',
  padding: '20px',
  backgroundColor: '#f8faf8',
  borderRadius: '8px',
  border: '1px solid #e5e8e5',
}

const benefitItem = {
  color: '#2d4a37',
  fontSize: '15px',
  lineHeight: '22px',
  margin: '0 0 8px 0',
}

const buttonContainer = {
  textAlign: 'center' as const,
  margin: '32px 0',
}

const button = {
  backgroundColor: '#4a6741',
  borderRadius: '8px',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: '600',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '14px 24px',
  border: 'none',
  cursor: 'pointer',
}

const hr = {
  borderColor: '#e5e8e5',
  margin: '32px 0',
}

const footer = {
  padding: '0 30px 24px',
}

const footerText = {
  color: '#666666',
  fontSize: '12px',
  lineHeight: '18px',
  margin: '0 0 8px 0',
  textAlign: 'center' as const,
}