function Projects() {

  const projetos = [
    {
      id: 1,
      nome: "Projeto Calculadora",
      descricao: "Uma calculadora feita com JavaScript."
    },
    {
      id: 2,
      nome: "Landing Page",
      descricao: "Página criada com HTML e CSS."
    },
    {
      id: 3,
      nome: "Portfólio React",
      descricao: "Meu primeiro projeto utilizando React."
    }
  ]

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((projeto) => (
        <div key={projeto.id}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
        </div>
      ))}

    </section>
  )
}

export default Projects