export default function Projetos(){

    const projetos = [
        {
            id:1,
            titulo:"Calculadora Simples",
            descricao:"Calculadora Simples Adição/Subtração/Multiplicacao/Divisao"
            
        },
        {
            id:2,
            titulo:"CRUD de Produtos",
            descricao:"CRUD de produtos"
        },
        {
            id:3,
            titulo:"Projeto Aplicativo Biblioteca",
            descricao:"Projeto Desenvolvimento de APPS - Biblioteca"
        }
    ]

    return(

        <section id="projetos" 
        className="min-h-screen bg-slate-900 text-white py-20 px-8">
            <div className="max-w-6xl mx-auto">
                <h2 
                className="text-5xl font-bold text-center mb-12">
                    Meus Projetos
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {projetos.map((projeto) => (
    <div
      key={projeto.id}
      className="bg-slate-800 rounded-xl shadow-lg hover:scale-105 transition duration-300 flex flex-col p-6"
    >
      <h3 className="text-2xl font-semibold mb-3">
        {projeto.titulo}
      </h3>

      <p className="text-slate-300 mb-4 flex-grow">
        {projeto.descricao}
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg">
        Ver Projeto
      </button>
    </div>
  ))}
</div>
            </div>
        </section>

    )
}