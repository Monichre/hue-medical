import {Card, CardContent} from '@/components/ui/card'

const credentials = [
  {
    title: 'Education',
    items: [
      'MSN, Chamberlain College of Nursing',
      'BSN, Grand Canyon University',
      'AS/RN, Valencia College',
    ],
  },
  {
    title: 'Certifications',
    items: [
      'AANP Board-Certified',
      'DEA X-Waiver (275 patients)',
      'Fluent in Spanish',
    ],
  },
  {
    title: 'Specializations',
    items: [
      'Addiction Medicine & MAT',
      'Trauma-Informed Care',
      'Co-occurring Disorders',
    ],
  },
]

const MeetAngelica = () => {
  return (
    <section id='about' className='section-padding bg-background'>
      <div className='content-width gutter'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-16 items-start'>
          {/* Main Bio */}
          <div className='lg:col-span-2' data-animate='angelica-text'>
            <div className='mb-8'>
              <h2 className='font-display text-4xl lg:text-5xl font-bold text-foreground mb-6'>
                Meet
                <span className='font-accent italic text-primary'>
                  {' '}
                  Angelica
                </span>
              </h2>
              <h3 className='text-xl text-secondary font-medium mb-6'>
                Angelica Pineiro-Stoltz, APRN, MSN, FNP-C
              </h3>
              <p className='text-lg text-foreground/80 font-medium mb-4'>
                Certified Nurse Practitioner – Psychiatry & Addiction Medicine
              </p>
            </div>

            <div className='mb-8' data-animate='angelica-image'>
              <img
                src='/19.png'
                alt='Angelica portrait'
                className='w-full h-[400px] object-cover rounded-lg shadow-editorial'
              />
            </div>

            <div className='prose prose-lg max-w-none text-foreground/80 space-y-6'>
              <p>
                Angelica Pineiro-Stoltz doesn't just work in mental health—she
                lives it, breathes it, and builds systems around it. As the
                founder and lead provider at Hue Medical, her private practice,
                Angelica brings nearly two decades of patient care experience as
                a bilingual psychiatric nurse practitioner.
              </p>

              <p>
                From detox to recovery, anxiety to schizophrenia, Angelica has
                walked alongside clients through every stage of their healing
                journeys. She specializes in comprehensive psychiatric
                assessments, precise medication management, and compassionate
                trauma-informed care—especially for those navigating
                co-occurring disorders in outpatient and residential settings.
              </p>

              <p>
                In addition to her role at Hue Medical, Angelica serves clients
                at NUWAY and Vinland National Center, expertly prescribing and
                managing medications such as Suboxone, naltrexone, Vivitrol, and
                Campral. Her true superpower lies in rebuilding therapeutic
                alliances, restoring trust for clients who've felt overlooked or
                lost within the healthcare system.
              </p>

              <p>
                A firm advocate for whole-person care, Angelica excels in
                bridging mental health, primary care, and recovery through
                collaborative, team-based approaches. She has launched clinics,
                established HIPAA-compliant procedures, and written policies
                that transform chaos into structured, accessible, and effective
                care.
              </p>

              <p className='text-sm'>
                When she's not prescribing medications or developing recovery
                plans, Angelica enjoys collaborative care discussions, diving
                into detailed policy manuals (seriously), and bringing humor and
                humanity into every interaction.
              </p>
            </div>
          </div>

          {/* Credentials Sidebar */}
          <div className='space-y-6'>
            {credentials.map((section, index) => (
              <Card key={index} className='bg-muted border-border/20'>
                <CardContent className='p-6'>
                  <h4 className='font-display text-lg font-bold text-foreground mb-4'>
                    {section.title}
                  </h4>
                  <ul className='space-y-2'>
                    {section.items.map((item, idx) => (
                      <li
                        key={idx}
                        className='text-sm text-foreground/70 flex items-start'
                      >
                        <div className='w-1 h-1 bg-secondary rounded-full mt-2 mr-3 flex-shrink-0' />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}

            <Card className='bg-primary/5 border-primary/20'>
              <CardContent className='p-6'>
                <h4 className='font-display text-lg font-bold text-foreground mb-3'>
                  Experience Highlights
                </h4>
                <p className='text-sm text-foreground/70 leading-relaxed'>
                  Diverse clinical experience spanning large behavioral health
                  organizations, rural treatment programs, community detox
                  centers in partnership with the American Indian Community, and
                  bustling primary care clinics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MeetAngelica
