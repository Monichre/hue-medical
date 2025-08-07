import {Card, CardContent} from '@/components/ui/card'

const services = [
  {
    title: 'Psychiatric Assessments',
    description:
      'Comprehensive evaluations to understand your mental health needs and create targeted treatment plans.',
    features: [
      'Dual Diagnosis Expertise',
      'Trauma-Informed Evaluation',
      'Medication Assessment',
    ],
  },
  {
    title: 'Medication Management',
    description:
      'Expert prescribing and monitoring of psychiatric medications including addiction treatment.',
    features: [
      'Suboxone/MAT Prescribing',
      'Vivitrol & Naltrexone',
      'Mood Stabilizer Management',
    ],
  },
  {
    title: 'Addiction Medicine',
    description:
      'Specialized care for substance use disorders with a focus on sustainable recovery.',
    features: ['Detox Support', 'Recovery Planning', 'Co-occurring Disorders'],
  },
]

export const ExpertCare = () => {
  return (
    <section id='services' className='section-padding bg-background'>
      <div className='content-width gutter'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* Image Side */}
          <div className='order-2 lg:order-1'>
            <div className='relative'>
              <img
                src='/15.png'
                alt='Artistic nature portrait blend - therapeutic connection'
                className='w-full h-[600px] object-cover shadow-editorial'
              />
              <div className='absolute -bottom-4 -right-4 w-24 h-24 bg-muted' />
            </div>
          </div>

          {/* Content Side */}
          <div className='order-1 lg:order-2'>
            <div className='mb-8'>
              <h2 className='font-display text-4xl lg:text-5xl font-bold text-foreground mb-4'>
                Expert Care,
                <br />
                <span className='font-accent italic text-secondary'>
                  Compassionate Approach
                </span>
              </h2>
              <p className='text-editorial text-foreground/80'>
                Angelica brings nearly two decades of psychiatric experience,
                specializing in addiction medicine and rebuilding therapeutic
                alliances for those who've felt overlooked.
              </p>
            </div>

            <div className='space-y-6'>
              {services.map((service, index) => (
                <Card
                  key={index}
                  className='hover-lift bg-card border-border/20'
                >
                  <CardContent className='p-6'>
                    <h3 className='font-display text-xl font-bold text-foreground mb-2'>
                      {service.title}
                    </h3>
                    <p className='text-foreground/70 mb-4'>
                      {service.description}
                    </p>
                    <ul className='space-y-1'>
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className='text-sm text-secondary flex items-center'
                        >
                          <div className='w-1 h-1 bg-secondary rounded-full mr-3' />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
