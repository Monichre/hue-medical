import {Button} from '@/components/ui/button'
import {Card, CardContent} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Textarea} from '@/components/ui/textarea'
import {Label} from '@/components/ui/label'

const BeginYourJourney = () => {
  return (
    <section id='contact' className='section-padding bg-background'>
      <div className='content-width gutter'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16'>
          {/* Contact Info */}
          <div>
            <h2 className='font-display text-4xl lg:text-5xl font-bold text-foreground mb-8'>
              Begin Your
              <br />
              <span className='font-accent italic text-primary'>Journey</span>
            </h2>

            <p className='text-editorial text-foreground/80 mb-8'>
              Ready to take the first step? Our intake specialists are here to
              guide you through the process with care and discretion.
            </p>

            <div className='space-y-6'>
              <div>
                <h3 className='font-display text-lg font-bold text-foreground mb-2'>
                  Schedule a Consultation
                </h3>
                <p className='text-foreground/70'>
                  Initial sessions available within 48 hours for urgent needs.
                </p>
              </div>

              <div>
                <h3 className='font-display text-lg font-bold text-foreground mb-2'>
                  Insurance & Payment
                </h3>
                <p className='text-foreground/70'>
                  We accept most major insurance plans and offer flexible
                  payment options.
                </p>
              </div>

              <div>
                <h3 className='font-display text-lg font-bold text-foreground mb-2'>
                  Privacy Assured
                </h3>
                <p className='text-foreground/70'>
                  All communications are HIPAA-compliant and completely
                  confidential.
                </p>
              </div>
            </div>

            <div className='mt-8 pt-8 border-t border-border'>
              <p className='text-sm text-secondary'>
                <strong>Crisis Support:</strong> If you're experiencing a mental
                health emergency, please call 988 or go to your nearest
                emergency room.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <Card className='shadow-editorial'>
            <CardContent className='p-8'>
              <form className='space-y-6'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <div>
                    <Label
                      htmlFor='firstName'
                      className='text-foreground font-medium'
                    >
                      First Name
                    </Label>
                    <Input
                      id='firstName'
                      className='mt-2 border-secondary focus:ring-primary'
                      placeholder='Your first name'
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor='lastName'
                      className='text-foreground font-medium'
                    >
                      Last Name
                    </Label>
                    <Input
                      id='lastName'
                      className='mt-2 border-secondary focus:ring-primary'
                      placeholder='Your last name'
                    />
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor='email'
                    className='text-foreground font-medium'
                  >
                    Email Address
                  </Label>
                  <Input
                    id='email'
                    type='email'
                    className='mt-2 border-secondary focus:ring-primary'
                    placeholder='your.email@example.com'
                  />
                </div>

                <div>
                  <Label
                    htmlFor='phone'
                    className='text-foreground font-medium'
                  >
                    Phone Number
                  </Label>
                  <Input
                    id='phone'
                    type='tel'
                    className='mt-2 border-secondary focus:ring-primary'
                    placeholder='(555) 123-4567'
                  />
                </div>

                <div>
                  <Label
                    htmlFor='message'
                    className='text-foreground font-medium'
                  >
                    How can we help?
                  </Label>
                  <Textarea
                    id='message'
                    className='mt-2 border-secondary focus:ring-primary resize-none h-32'
                    placeholder='Tell us about your goals and how we can support you...'
                  />
                </div>

                <div className='pt-4'>
                  <Button
                    type='submit'
                    size='lg'
                    className='w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-editorial'
                  >
                    Send Message
                  </Button>
                </div>

                <p className='text-xs text-secondary text-center'>
                  By submitting this form, you agree to our privacy policy and
                  consent to be contacted about our services.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default BeginYourJourney
