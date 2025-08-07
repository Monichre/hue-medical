const principles = [
  {
    title: 'Trauma-Informed',
    description:
      'Every interaction is designed with understanding of how trauma affects healing and recovery.',
  },
  {
    title: 'Bilingual Care',
    description:
      'Fluent Spanish services ensure cultural competency and comfortable communication.',
  },
  {
    title: 'Whole-Person Approach',
    description:
      'Bridging mental health, primary care, and addiction recovery through collaborative care.',
  },
  {
    title: 'Trust Rebuilding',
    description:
      'Specializing in restoring therapeutic relationships for those failed by previous providers.',
  },
]

const ApproachSection = () => {
  return (
    <section id='approach' className='section-padding bg-muted'>
      <div className='content-width gutter'>
        <div className='text-center mb-16'>
          <h2 className='font-display text-4xl lg:text-6xl font-bold text-foreground mb-6'>
            Angelica's
            <span className='font-accent italic text-primary'> Approach</span>
          </h2>
          <p className='text-editorial text-foreground/80 max-w-2xl mx-auto'>
            Nearly two decades of psychiatric expertise focused on rebuilding
            trust and creating structured, accessible, and effective care.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
          {/* Content Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
            {principles.map((principle, index) => (
              <div key={index} className='text-center md:text-left'>
                <div className='w-12 h-12 bg-primary rounded-full mx-auto md:mx-0 mb-4 flex items-center justify-center'>
                  <span className='text-primary-foreground font-display font-bold'>
                    {index + 1}
                  </span>
                </div>
                <h3 className='font-display text-xl font-bold text-foreground mb-3'>
                  {principle.title}
                </h3>
                <p className='text-foreground/70 leading-relaxed'>
                  {principle.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className='relative'>
            <img
              src='/15.png'
              alt='Artistic portrait with geometric elements - therapeutic perspective'
              className='w-full h-[500px] object-cover shadow-editorial'
            />
            <div className='absolute top-4 left-4 w-16 h-16 bg-primary/20' />
          </div>
        </div>

        {/* Quote Section */}
        <div className='mt-20 text-center'>
          <blockquote className='font-accent text-2xl lg:text-3xl text-primary italic max-w-3xl mx-auto'>
            "My true superpower lies in rebuilding therapeutic alliances,
            restoring trust for clients who've felt overlooked or lost within
            the healthcare system."
          </blockquote>
          <cite className='block mt-6 text-secondary font-body'>
            — Angelica Pineiro-Stoltz, APRN, MSN, FNP-C
          </cite>
        </div>
      </div>
    </section>
  )
}

export default ApproachSection
