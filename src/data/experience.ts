import type { Experience } from '../types/experience'

export const experience: Experience[] = [
  {
    period: 'Recent',
    role: 'Full Stack Developer',
    emphasis: 'Shipping product-facing systems from interface layer to deployment.',
    highlights: [
      'Built web platforms with a product mindset, not just isolated features.',
      'Translated ambiguous requirements into maintainable application architecture.',
    ],
  },
  {
    period: 'Platform Work',
    role: 'Backend and Integration Engineer',
    emphasis: 'Reliable APIs, business workflows, and connected service orchestration.',
    highlights: [
      'Worked across Java, Spring Boot, Python, and database-backed service layers.',
      'Improved delivery confidence with stronger contracts and deployment hygiene.',
    ],
  },
  {
    period: 'Exploration',
    role: 'Mobile and IoT Builder',
    emphasis: 'Cross-platform apps and connected product ideas with real-world constraints.',
    highlights: [
      'Built mobile experiences in Flutter and Kotlin where device context mattered.',
      'Explored IoT telemetry pipelines and interface patterns for live systems.',
    ],
  },
]
