import './globals.css'

export const metadata = {
  title: 'M. Karthikeyan — AI & Data Science Engineer',
  description: 'Portfolio of M. Karthikeyan — AI & Data Science | Automation Developer | Full-Stack Python. Building scalable, impact-focused AI solutions.',
  keywords: ['Karthikeyan', 'AI Engineer', 'Data Scientist', 'Automation Developer', 'Full-Stack Python', 'Portfolio', 'n8n', 'FastAPI'],
  authors: [{ name: 'M. Karthikeyan' }],
  openGraph: {
    title: 'M. Karthikeyan — AI & Data Science Engineer',
    description: 'Portfolio of M. Karthikeyan — AI & Data Science | Automation Developer | Full-Stack Python.',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
