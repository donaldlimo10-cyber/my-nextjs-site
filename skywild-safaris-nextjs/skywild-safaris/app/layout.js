import './globals.css'

export const metadata = {
  title: 'Sky Wild Safaris Limited | Explore The Wild With Us',
  description: 'Luxury safari experiences across Kenya, Tanzania and Uganda. Expertly crafted journeys through the Masai Mara, Serengeti, Amboseli and beyond.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
