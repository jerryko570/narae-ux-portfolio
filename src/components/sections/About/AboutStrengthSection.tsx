import Section from '@/components/ui/Section'
import Text from '@/components/ui/Text/Text'
import NumberedCard from '@/components/ui/Cards/NumberCard'
import FadeIn from '@/components/ui/FadeIn'
import { aboutStrengths, aboutDevPortfolio } from '@/data/projects/about'

export default function AboutStrengthSection() {
  return (
    <Section className='bg-blue-200'>
      <FadeIn>
        <Text as='h4' className='mb-6 font-bold'>
          이런 디자이너입니다
        </Text>
      </FadeIn>

      <div className='grid grid-cols-3 gap-6'>
        {aboutStrengths.map((item, i) => (
          <FadeIn key={item.number} delay={0.2 + i * 0.15}>
            <NumberedCard
              number={item.number}
              title={item.title}
              description={item.description}
              theme='white'
              badgeTheme={item.badgeTheme}
              className='transition-all duration-300 hover:-translate-y-1 hover:bg-blue-100'
            />
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.7}>
        <div className='mt-8 flex flex-wrap items-center gap-x-4 gap-y-2'>
          <Text as='p' className='text-sm text-gray-600'>
            {aboutDevPortfolio.description}
          </Text>
          <a
            href={aboutDevPortfolio.url}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-1 text-sm font-semibold text-blue-500 underline-offset-4 transition hover:underline'
          >
            <span>{aboutDevPortfolio.label}</span>
            <span aria-hidden>↗</span>
          </a>
        </div>
      </FadeIn>
    </Section>
  )
}
