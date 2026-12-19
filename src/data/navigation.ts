export const sectionLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#journey', label: 'Journey' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export const chapters = {
  skills: { numeral: 'I', title: 'The Index', subject: 'Skills' },
  journey: { numeral: 'II', title: 'The Chronicle', subject: 'Journey' },
  projects: { numeral: 'III', title: 'The Collection', subject: 'Projects' },
  contact: { numeral: 'IV', title: 'Epilogue', subject: 'Contact' },
}

export type ChapterId = keyof typeof chapters
