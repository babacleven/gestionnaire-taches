// ============================================
// Gestionnaire de tâches - Semaine 9 (Avancé)
// Objets et tableaux combinés, map / filter / reduce,
// identifiants uniques et suppression par identifiant
// ============================================

// --- Données : chaque tâche est un objet { id, titre, priorite, terminee } ---
const taches = [
  { id: 1, titre: "Réviser les méthodes map et filter", priorite: "haute",   terminee: true  },
  { id: 2, titre: "Créer le tableau de bord",           priorite: "moyenne", terminee: true  },
  { id: 3, titre: "Pousser le projet sur GitHub Pages", priorite: "haute",   terminee: false },
  { id: 4, titre: "Rédiger le README",                  priorite: "basse",   terminee: false },
  { id: 5, titre: "Relire le code de la semaine",       priorite: "moyenne", terminee: false }
];

// Compteur : génère des identifiants uniques pour chaque nouvelle tâche
let prochainId = taches.length + 1;

// Filtre actif : "toutes" | "en-cours" | "terminees"
let filtreActif = "toutes";

// Libellés lisibles pour les priorités (clés = valeurs dans les données)
const LIBELLES_PRIORITES = {
  haute: "Haute",
  moyenne: "Moyenne",
  basse: "Basse"
};

// --- Le pont JS -> page ---
const listeTaches = document.querySelector("#liste-taches");
const kpiTotal = document.querySelector("#kpi-total");
const kpiTerminees = document.querySelector("#kpi-terminees");
const kpiTaux = document.querySelector("#kpi-taux");
const barreTaux = document.querySelector("#barre-taux");
const compteurListe = document.querySelector("#compteur-liste");
const inputTitre = document.querySelector("#titre-tache");
const selectPriorite = document.querySelector("#priorite-tache");
const boutonAjouter = document.querySelector("#bouton-ajouter");
const boutonsFiltre = document.querySelectorAll(".barre-filtres button[data-filtre]");

// ============================================
// Petits utilitaires
// ============================================

// Protège le HTML contre les caractères saisis par l'utilisateur (anti-XSS)
function echapperHtml(texte) {
  return texte
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Crée un objet tâche avec un identifiant unique
function creerTache(titre, priorite) {
  return {
    id: prochainId++,
    titre: titre,
    priorite: priorite,
    terminee: false
  };
}

// ============================================
// Statistiques du tableau de bord
// (map / filter / reduce)
// ============================================

// reduce : nombre total de tâches
function totalTaches() {
  return taches.reduce((compte) => compte + 1, 0);
}

// filter : nombre de tâches terminées
function tachesTerminees() {
  return taches.filter((tache) => tache.terminee).length;
}

// reduce : taux de complétion en pourcentage (0 si aucune tâche)
function tauxCompletion() {
  const total = totalTaches();
  if (total === 0) return 0;
  return Math.round((tachesTerminees() / total) * 100);
}

// Regroupe les trois indicateurs pour les cartes KPI
function obtenirStatistiques() {
  return {
    total: totalTaches(),
    terminees: tachesTerminees(),
    taux: tauxCompletion()
  };
}

// ============================================
// Opérations sur les tâches
// ============================================

// Ajoute une tâche puis réaffiche tout
function ajouterTache(titre, priorite) {
  taches.push(creerTache(titre, priorite));
  rendre();
}

// Supprime une tâche par son identifiant (findIndex + splice)
function supprimerTache(id) {
  const index = taches.findIndex((tache) => tache.id === id);
  if (index !== -1) {
    taches.splice(index, 1);
  }
  rendre();
}

// Bascule l'état terminé / en cours (find)
function basculerTache(id) {
  const tache = taches.find((t) => t.id === id);
  if (tache) {
    tache.terminee = !tache.terminee;
  }
  rendre();
}

// filter : renvoie la liste selon le filtre demandé
function filtrer(etat) {
  if (etat === "en-cours") {
    return taches.filter((tache) => !tache.terminee);
  }
  if (etat === "terminees") {
    return taches.filter((tache) => tache.terminee);
  }
  return taches;
}

// ============================================
// Affichage (map)
// ============================================

// Construit le HTML d'une ligne de tâche
function creerLigne(tache) {
  const classe = tache.terminee ? "tache terminee" : "tache";
  const symbole = tache.terminee ? "↩" : "✓";
  const libelleAction = tache.terminee ? "Rouvrir la tâche" : "Marquer comme terminée";

  return `
    <li class="${classe}" data-id="${tache.id}">
      <span class="titre-tache">${echapperHtml(tache.titre)}</span>
      <div class="actions-tache">
        <span class="priorite priorite-${tache.priorite}">${LIBELLES_PRIORITES[tache.priorite]}</span>
        <button type="button" class="bouton-ok" data-action="basculer" title="${libelleAction}">${symbole}</button>
        <button type="button" class="bouton-supprimer" data-action="supprimer" title="Supprimer">✕</button>
      </div>
    </li>
  `;
}

// Met à jour la liste ET les 3 cartes KPI à chaque opération
function rendre() {
  const stats = obtenirStatistiques();
  const listeAffichee = filtrer(filtreActif);

  kpiTotal.textContent = stats.total;
  kpiTerminees.textContent = stats.terminees;
  kpiTaux.textContent = stats.taux + " %";
  barreTaux.style.width = stats.taux + "%";                       // la largeur est pilotée par le JS
  barreTaux.setAttribute("aria-valuenow", stats.taux);

  listeTaches.innerHTML = listeAffichee.length
    ? listeAffichee.map(creerLigne).join("")
    : '<li class="aucune-tache">Aucune tâche dans ce filtre.</li>';

  compteurListe.textContent = listeAffichee.length + " tâche(s) affichée(s)";
}

// ============================================
// Événements : la page devient interactive
// ============================================

// Délégation : un seul écouteur gère Terminer / Supprimer sur toutes les lignes
listeTaches.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-action]");
  if (!bouton) return;

  const ligne = bouton.closest(".tache");
  const id = Number(ligne.dataset.id);

  if (bouton.dataset.action === "basculer") basculerTache(id);
  if (bouton.dataset.action === "supprimer") supprimerTache(id);
});

// Ajout d'une tâche depuis le formulaire
boutonAjouter.addEventListener("click", () => {
  const titre = inputTitre.value.trim();
  if (!titre) {
    inputTitre.focus();
    return;
  }
  ajouterTache(titre, selectPriorite.value);
  inputTitre.value = "";
  inputTitre.focus();
});

// La touche Entrée dans le champ titre ajoute aussi la tâche
inputTitre.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Enter") boutonAjouter.click();
});

// Filtres : le bouton actif reçoit la classe .actif
boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    filtreActif = bouton.dataset.filtre;
    boutonsFiltre.forEach((b) => b.classList.toggle("actif", b === bouton));
    rendre();
  });
});

// ============================================
// Démonstration : les fonctions s'utilisent aussi
// depuis la console (navigateur ou Node)
// ============================================

rendre();                                            // affichage initial

console.log("Statistiques :", obtenirStatistiques());
console.log("En cours :", filtrer("en-cours").map((t) => t.titre));
console.log("Terminées :", filtrer("terminees").map((t) => t.titre));
