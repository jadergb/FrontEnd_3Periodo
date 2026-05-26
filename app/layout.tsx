import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Meu Portfólio',
  description: 'Portfólio construído com Next.js',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-gray-50 text-gray-900 font-sans min-h-screen flex flex-col">
        <nav className="bg-blue-900 text-white p-4 shadow-md">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wider">Portfólio</h1>
            <ul className="flex space-x-6 text-sm font-medium">
              <li><Link href="/" className="hover:text-blue-300 transition">Home</Link></li>
              <li><Link href="/sobre" className="hover:text-blue-300 transition">Sobre</Link></li>
              <li><Link href="/academico" className="hover:text-blue-300 transition">Acadêmico</Link></li>
              <li><Link href="/profissional" className="hover:text-blue-300 transition">Profissional</Link></li>
              <li><Link href="/projetos" className="hover:text-blue-300 transition">Projetos</Link></li>
            </ul>
          </div>
        </nav>
        <main className="flex-grow max-w-5xl mx-auto w-full p-8">
          {children}
        </main>
        <footer className="bg-gray-800 text-white text-center p-4 text-sm mt-auto">
          © {new Date().getFullYear()} - Desenvolvido com Next.js e Tailwind CSS
        </footer>
      </body>
    </html>
  )
}