import './globals.css'

export const metadata = {
  title: 'Recommended Recipes',
  description: 'Discover our hand-picked recommended recipes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  )
}
