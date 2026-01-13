import AddProjets from "../components/AddProjets";
import CurrentProjets from "../components/CurrentProjets";
import NextProjets from "../components/NextProjets";
import { useState } from "react";





function Home() {

  const [projects, setProjects] = useState([ {"nom" : "test", "description": "description test", "status": "en cours", "id": 1},
    {"nom" : "test", "description": "description bientôt", "status": "a venir", "id": 2}
   ]);

   function addProjects (nouveauProjet){
    setProjects([...projects, nouveauProjet]);
   }

   function deleteProjet(id){
      const nouveauxProjets = projects.filter(
        (projet) => projet.id !== id
      );

      setProjects(nouveauProjets)
   }

  return (
    <div>
      <AddProjets addProjects={addProjects} />
      <CurrentProjets projets={projects} deleteProjet={deleteProjet} />
      <NextProjets projets={projects} deleteProjet={deleteProjet} />
    </div>
  )
}


export default Home;