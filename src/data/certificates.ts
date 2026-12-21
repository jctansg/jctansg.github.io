/*
  Certificates are English-only by design. Add or edit entries here; the
  badges page renders them as-is on every locale.
*/
export type Certificate = {
  id: string
  title: string
  issuer: string
  date: string
}

export const CERTIFICATES: Certificate[] = [
  { id: 'wmi-cco', title: 'Certified Compliance Officer', issuer: 'Wealth Management Institute', date: '2027' },
  { id: 'sci-gi', title: 'Cert SCI (General Insurance)', issuer: 'Singapore College of Insurance', date: '2026'},
  { id: 'smu-lssbb', title: 'Lean Six Sigma Black Belt', issuer: 'Singapore Management University', date: '2025' },
  { id: 'ial-aclp', title: 'Advanced Certificate in Learning and Performance', issuer: 'Institute of Adult Learning', date: '2023' },
]
