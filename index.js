const fs = require("fs");
const prompt = require("prompt-sync")();
const path = "./class.json";

const raw = fs.readFileSync("./class.json");
const data = JSON.parse(raw);

let count = 2;
const addStudents = () => {
  const nom = prompt("enter name : ");

  data.push({
    id: count,
    nom,
    present: false,
    competences: {},
  });
  fs.writeFileSync(path, JSON.stringify(data, null, 2));
  count++;
  console.log("Added!");
};

// addStudents();
// console.log(data);
function markPresence() {
  const id = Number(prompt("enter id: "));
  const option = prompt("mark presence O/N: ").toLowerCase();
  const student = data.find((el) => el.id === id);

  if (option === "o") {
    student.present = true;
    fs.writeFileSync(path, JSON.stringify(data));
  } else if (option === "n") {
    student.present = false;
    fs.writeFileSync(path, JSON.stringify(data));
  }

  console.table(student);
}
// markPresence();

function ajouterCompetence() {
  const id = Number(prompt("Entrez l'ID de l'élève : "));
  const eleve = data.find((e) => e.id === id);

  if (!eleve) {
    console.log("Élève introuvable !");
    return;
  }

  const nomCompetence = prompt(
    "Nom de la compétence (ex: HTML, JavaScript) : "
  );
  console.log("Niveaux disponibles : Critique, Moyen, Bon, Excellent");
  const niveau = prompt("Niveau de la compétence : ").toLowerCase();

  const niveauxValides = ["critique", "moyen", "bon", "excellent"];

  if (!niveauxValides.includes(niveau)) {
    console.log("Niveau invalide !");
    return;
  }

  eleve.competences[nomCompetence] = niveau;
  fs.writeFileSync(path, JSON.stringify(data));

  console.log(
    `Compétence ${nomCompetence} ajoutée pour ${eleve.nom} avec le niveau ${niveau}`
  );
}

// ajouterCompetence();

function afficherEleve() {
  const id = Number(prompt("Entrez l'ID de l'élève : "));
  const eleve = data.find((e) => e.id === id);

  if (!eleve) {
    console.log("Élève introuvable !");
    return;
  }

  console.table(eleve);
}

function listerElevesValidants() {
  const elevesValidants = data.filter((eleve) => {
    const competences = Object.values(eleve.competences);

    if (competences.length === 0) return false;

    return competences.every(
      (niveau) => niveau === "bon" || niveau === "excellent"
    );
  });

  if (elevesValidants.length === 0) {
    console.log(" Aucun élève validant trouvé");
    return;
  }

  elevesValidants.forEach((eleve) => {
    console.log(`\n ${eleve.nom} (ID: ${eleve.id})`);
    for (const [comp, niveau] of Object.entries(eleve.competences)) {
      console.log(`${comp}: ${niveau}`);
    }
  });
}

function chargerDonnees() {
  const data = fs.readFileSync("class.json", "utf-8");

  const classe = JSON.parse(data);

  console.table(classe);
}

// listerElevesValidants();
function afficherMenu() {
  console.log("\n╔═══════════════════════════════════════╗");
  console.log("║   SYSTÈME DE GESTION DE CLASSE       ║");
  console.log("╚═══════════════════════════════════════╝");
  console.log("1. Ajouter un élève");
  console.log("2. Marquer une présence");
  console.log("3. Ajouter une compétence");
  console.log("4. Afficher une fiche élève");
  console.log("5. Voir les élèves validants");
  console.log("6. Charger (lire depuis un fichier JSON)");
  console.log("0. Quitter");
  console.log("═══════════════════════════════════════\n");
}

function demarrer() {
  console.log("\n🎓 Bienvenue dans le Système de Gestion de Classe!\n");

  while (true) {
    afficherMenu();
    const choix = prompt("Choisissez une option (1-8) : ");

    console.log("");

    if (choix == 0) {
      console.log("👋 Au revoir !");

      break;
    }

    switch (choix) {
      case "1":
        addStudents();
        break;
      case "2":
        markPresence();
        break;
      case "3":
        ajouterCompetence();
        break;
      case "4":
        afficherEleve();
        break;
      case "5":
        listerElevesValidants();
        break;
      case "6":
        chargerDonnees();

        break;

      default:
        console.log("❌ Option invalide !");
    }
  }
}

demarrer();
