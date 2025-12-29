import './globals.css'

export const metadata = {
  title: 'The Digital Wall - An Animated Story',
  description: 'How politics shapes technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: 'hidden' }}>{children}</body>
    </html>
  )
}
