import '../styles/NextProjets.scss'

function NextProjets( {projets} ) {

  const projetsNext = projets.filter(
    (projet) => projet.status === "a venir"
  )

  return (
    <section className="next-projects">
      <h2>A venir</h2>

      {projetsNext.map((projet, index) => (
        <div className="next-projects-container" key={index}>
        <img src= {null} alt="pas d'images pour le moment" />

        <div className="next-projects-details-container">
          <h3> {projet.nom} </h3>

          <div className="next-projects-details">
            <p> {projet.nom} </p>
            <p> {projet.description} </p>
            <p> {projet.status} </p>
          </div>
        </div>
      </div>
      )

      )}
      
    </section>
  );
}

export default NextProjets;
