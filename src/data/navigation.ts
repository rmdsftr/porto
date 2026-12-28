export const chapters = {
  about: { numeral: 'I', title: 'Prologue', subject: 'About' },
  skills: { numeral: 'II', title: 'The Index', subject: 'Skills' },
  journey: { numeral: 'III', title: 'The Chronicle', subject: 'Journey' },
  projects: { numeral: 'IV', title: 'The Collection', subject: 'Projects' },
  contact: { numeral: 'V', title: 'Epilogue', subject: 'Contact' },
}

export type ChapterId = keyof typeof chapters
