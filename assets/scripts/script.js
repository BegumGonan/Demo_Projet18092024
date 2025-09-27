// Selecteurs : Récuperation des éléments du DOM (Document object model)
const entreeTache = document.getElementById('entree-cache');
const boutonAjouteTache = document.getElementById('bouton-ajouter-tache');
const boutonSupprimerTache = document.getElementById('bouton-supprimer-toutes-tache');
const listeTache = document.getElementById('liste-taches');
const messageErreur = document.getElementById('message-erreur');

let currentId = 1

// Tableau pour stocker les tâches sous la forme d'objets, avec quelque tâche apr defeut
let taches = [
    {id : genererId(), texte : "Apprendre Javascript", terminee : false},
    {id : genererId(), texte : "Faire les courses", terminee : true},
    {id : genererId(), texte : "Lire un livre", terminee : false}
]

function genererId(){
    return currentId++;
}

console.log(entreeTache);


// Fonction pour afficher les tâches dans la liste
function afficherTache(){
    // Vider la liste actuelle avant d'ajouter les tâches mise à jour
    listeTache.innerHTML = '';

    // Parcourir le tableau des tâches
    for (let i = 0; i < taches.length; i++) {
        const tache = taches[i];
        
        // Création de ma balise html
        const elementListe = document.createElement('li');

        elementListe.textContent = (tache.terminee) ? `✅ ${tache.texte}` : `❌ ${tache.texte}`;
        
        // Ajouter un événment pour marquer une tâche comme términée ou non términée
        elementListe.addEventListener('click', () => marquerCommeTerminer(tache.id))

        // Créer un boutton pour supprimer une tâche
        const bouttonSupprimer = document.createElement('button');
        bouttonSupprimer.textContent = 'Supprimer';
        bouttonSupprimer.classList.add('boutton-supprimer');
        bouttonSupprimer.onclick = () => {
            supprimerTache(tache.id);
        }

        console.log(bouttonSupprimer);
        console.log(elementListe);

        // Ajouter le boutton de suppression à l'élément de la liste
        elementListe.appendChild(bouttonSupprimer);

        // Ajouter l'élément à la liste des tâches
        listeTache.appendChild(elementListe)
    }

}

function ajouterTache(){
    const textNouvelleTache = entreeTache.value.trim();

    // Vérifier si le champ de saisie est vide
    if (textNouvelleTache === '') {
        messageErreur.textContent = "Veuillez entrer une tâche";
        messageErreur.classList.remove('cache');
        return;
    }

    // Créer une nouvelle tâche et l'ajouter au tableau
    const nouvelleTache = {
        id : genererId(),
        texte : textNouvelleTache,
        terminee : false
    }

    taches.push(nouvelleTache);
    entreeTache.value = ''; // Réinitialiser le champ saisie

    //  Cacher message d'erreur
    messageErreur.classList.add('cacher');

    // Mettre à jour l'affichage des tâches
    afficherTache()
}

function marquerCommeTerminer(id) {
    // Trouver la tâche a mettre a jour en utilisant son identifiant
    const tache = taches.find(element => element.id !== id);

    if(tache) {
        tache.terminee = !tache.terminee; // Basculer l'étàt de tâche
        afficherTache();
    };
}

function supprimerToutesLesTaches() {
    taches = []; // Réinisiatiliser le tableau des tâches
    afficherTache(); //Mettre a jour les tâches
}

function supprimerTache(id){
    // Filtrer le tableau pour exclire la tâche à supprimer
    taches = taches.filter(element => element.id !== id)
    afficherTache();
};

afficherTache()

// Evenment
boutonAjouteTache.addEventListener('click', ajouterTache);
boutonSupprimerTache.addEventListener('click', supprimerToutesLesTaches);