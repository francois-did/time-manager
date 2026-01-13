import '../styles/CurrentProjets.scss'

function CurrentProjets({ projets, deleteProjet }) {

  const projetsEnCours = projets.filter(
    (projet) => projet.status === "en cours"
  );


  return (
    <section className="current-projects">
      <h2>En cours</h2>

      {projetsEnCours.map((projet) => (
        <div className="current-Projets-container" key={projet.id}>

          <img src={null} alt="pas d'images pour le moment" />

          <div className="current-projects-details-container">
            <h3>{projet.nom}</h3>

            <div className='current-projects-details'>
              <p>{projet.description}</p>
              <p>{projet.status}</p>
            </div>
          </div>

          <button onClick={()=> deleteProjet(projet.id) }> supprimer </button>

        </div>
      ))}

    </section>
  );
}

export default CurrentProjets;
