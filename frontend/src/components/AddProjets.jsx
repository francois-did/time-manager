import '../styles/AddProjets.scss';

function AddProjets({ addProjects }) {

  function handleClick() {
    const nouveauProjet = {
      nom: "Nouveau projet " + Date.now(),
      description: "Projet ajouté via le bouton",
      status: "en cours",
      id : Date.now()
    };

    addProjects(nouveauProjet);
  }

  return (
    <div className="add-projects-container">
      <h2>Add Projects Component</h2>

      <div className="add-projects-form">
        <p>Nom</p>
        <p>Photo</p>
        <p>descriptions</p>
        <p>Date</p>
        <p>Status</p>
      </div>

      <button onClick={handleClick}> + Ajouter Project </button>
    </div>
  );
}

export default AddProjets;
