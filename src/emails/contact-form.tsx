import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Hr,
  Preview,
  Font,
} from '@react-email/components'

interface ContactFormEmailProps {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  timestamp: string
}

export default function ContactFormEmail({
  name,
  email,
  phone,
  subject,
  message,
  timestamp
}: ContactFormEmailProps) {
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
      <Preview>New contact form submission from {name}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Heading style={h1}>New Contact Form Submission</Heading>
            <Text style={timestampStyle}>Received: {timestamp}</Text>
          </Section>
          
          <Hr style={hr} />
          
          <Section style={section}>
            <Heading as="h2" style={h2}>Contact Information</Heading>
            <Text style={text}>
              <strong>Name:</strong> {name}
            </Text>
            <Text style={text}>
              <strong>Email:</strong> {email}
            </Text>
            {phone && (
              <Text style={text}>
                <strong>Phone:</strong> {phone}
              </Text>
            )}
            <Text style={text}>
              <strong>Subject:</strong> {subject}
            </Text>
          </Section>
          
          <Hr style={hr} />
          
          <Section style={section}>
            <Heading as="h2" style={h2}>Message</Heading>
            <Text style={messageText}>{message}</Text>
          </Section>
          
          <Hr style={hr} />
          
          <Section style={footer}>
            <Text style={footerText}>
              This message was sent via the Hue Medical contact form.
              Please respond directly to {email} to continue the conversation.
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
}

const header = {
  padding: '24px 30px',
  backgroundColor: '#2d4a37',
  borderRadius: '8px 8px 0 0',
}

const h1 = {
  color: '#f0f4f0',
  fontSize: '24px',
  fontWeight: '600',
  margin: '0 0 8px 0',
}

const timestampStyle = {
  color: '#a5b5a5',
  fontSize: '14px',
  margin: '0',
}

const section = {
  padding: '24px 30px 0',
}

const h2 = {
  color: '#2d4a37',
  fontSize: '18px',
  fontWeight: '600',
  margin: '0 0 16px 0',
}

const text = {
  color: '#333333',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0 0 12px 0',
}

const messageText = {
  color: '#333333',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '0',
  padding: '16px',
  backgroundColor: '#f8faf8',
  borderRadius: '6px',
  border: '1px solid #e5e8e5',
}

const hr = {
  borderColor: '#e5e8e5',
  margin: '24px 0',
}

const footer = {
  padding: '0 30px',
}

const footerText = {
  color: '#666666',
  fontSize: '14px',
  lineHeight: '20px',
  margin: '0',
  fontStyle: 'italic',
}