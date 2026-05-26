export default function Sobre() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">Sobre Mim</h2>
      <p className="text-lg text-gray-700 leading-relaxed">
        Sou um profissional de tecnologia com uma base sólida em telecomunicações e uma forte paixão pelo desenvolvimento de software full-stack. Meu foco está em construir sistemas eficientes, desde o backend estruturado até interfaces dinâmicas. Além de codar, tenho interesse contínuo por ambientes Linux (especialmente Ubuntu), montagem de hardware e otimização de performance, e mantenho a rotina ativa na academia.
      </p>
      
      <h3 className="text-2xl font-semibold text-gray-800 mt-8">Tecnologias Utilizadas Neste Projeto</h3>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {['Next.js (App Router)', 'React', 'Tailwind CSS', 'TypeScript', 'GitHub REST API'].map((tech) => (
          <li key={tech} className="bg-white p-4 rounded-lg shadow border border-gray-100 flex items-center justify-center font-medium text-blue-800">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  )
}