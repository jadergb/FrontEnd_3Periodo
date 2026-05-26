export default async function Projetos() {
  const res = await fetch('https://api.github.com/users/jadergb/repos?sort=updated&per_page=4', {
    next: { revalidate: 3600 } 
  });
  const repos = res.ok ? await res.json() : [];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-900 border-b-2 border-blue-200 pb-2">Projetos Desenvolvidos</h2>
      
      {/* Projetos Manuais de Destaque */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800">Dashboard de E-commerce</h3>
          <p className="text-sm text-blue-600 mb-3">Node.js, Back4App, Chart.js</p>
          <p className="text-gray-600">Painel web para acompanhamento de vendas, gerenciamento de dados no backend com Back4App e visualização gráfica com Chart.js.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800">Verificador Climático</h3>
          <p className="text-sm text-blue-600 mb-3">Supabase, Render</p>
          <p className="text-gray-600">Aplicação de software com banco de dados Supabase e deploy realizado na plataforma Render para verificação meteorológica.</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <h3 className="text-xl font-bold text-gray-800">Projeto Extensão E-civil</h3>
          <p className="text-sm text-blue-600 mb-3">BIA/FACEPE, ESP-32, Arduino</p>
          <p className="text-gray-600">Desenvolvimento de sistemas eletrônicos baseados em microcontroladores aplicados à engenharia civil.</p>
        </div>
      </div>

      {/* Resultados da API Pública */}
      <h3 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Repositórios Recentes (via GitHub API)</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {repos.length > 0 ? repos.map((repo: any) => (
          <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="block bg-blue-50 border border-blue-100 p-5 rounded-xl hover:bg-blue-100 transition">
            <h4 className="text-lg font-bold text-blue-900">{repo.name}</h4>
            <p className="text-gray-600 text-sm mt-2">{repo.description || 'Sem descrição.'}</p>
            <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-gray-500">
              <span className="bg-blue-200 text-blue-800 px-2 py-1 rounded">{repo.language || 'Code'}</span>
              <span>⭐ {repo.stargazers_count}</span>
            </div>
          </a>
        )) : (
          <p className="text-gray-500">Não foi possível carregar os repositórios (verifique o usuário do GitHub no código).</p>
        )}
      </div>
    </div>
  )
}