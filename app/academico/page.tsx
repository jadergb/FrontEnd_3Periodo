export default function Academico() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">Experiência Acadêmica</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
        <h3 className="text-xl font-bold text-gray-800">Sistemas para Internet</h3>
        <p className="text-blue-600 font-medium">Universidade Católica de Pernambuco (UNICAP)</p>
        <p className="text-gray-500 text-sm mt-1">Março de 2025 - Presente</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600">
        <h3 className="text-xl font-bold text-gray-800">Técnico em Telecomunicações</h3>
        <p className="text-blue-600 font-medium">Instituto Federal de Pernambuco (IFPE)</p>
        <p className="text-gray-500 text-sm mt-1">Concluído em Novembro de 2024</p>
      </div>
    </div>
  )
}