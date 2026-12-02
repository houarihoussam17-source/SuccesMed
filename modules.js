// ===== modules.js : TES modules, cours et questions =====
// C'est le seul fichier à modifier pour ajouter des QCM.
// 1) Ajouter une QUESTION : copie un bloc { id:"q2", texte:"...", options:[...] } dans la liste "questions" d'un cours.
// 2) Ajouter un COURS : copie un bloc { id:"mon-cours", titre:"Mon cours", questions:[ ... ] } dans la liste "cours" du module.
// Règles : chaque "id" est unique dans son cours, sans espace ni accent, et on ne le change plus après (il garde la progression).
// Dans options : ok:true = bonne réponse (plusieurs possibles), exp = explication courte.

const WHATSAPP_NUM = "212600000000"; // <-- METS TON NUMÉRO ici : indicatif pays + numéro, sans + ni espaces (ex : 212612345678)

const ICONES = {
  os:'<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  bio:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/>',
  onde:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  stats:'<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
  livre:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>'
};

const MODULES_QCM = {
  "Anatomie 1": { id:"anat1", icone:"os", couleur:"#ef4444", diff:"Difficile", note:4, cours:[
    { id:"cage-thoracique", titre:"Cage thoracique", questions:[
      { id:"q1", texte:"Quel est le nom de la bifurcation trachéale ?", options:[
        { t:"Le hile pulmonaire", ok:false, exp:"Zone de la face médiastinale du poumon où entrent et sortent la bronche, les vaisseaux et les nerfs." },
        { t:"Le tronc intermédiaire", ok:false, exp:"Portion de la bronche principale droite située après la bronche lobaire supérieure." },
        { t:"La fourchette trachéale", ok:false, exp:"Ce terme ne désigne pas la bifurcation de la trachée." },
        { t:"La carène", ok:true, exp:"Éperon situé à la division de la trachée en deux bronches principales, vers T4-T5." },
        { t:"L’isthme", ok:false, exp:"Désigne un rétrécissement (par exemple l’isthme de la thyroïde), pas la bifurcation trachéale." }
      ]}
    ]}
  ]},
  "Biophysique 1":        { id:"biophy1", icone:"onde",  couleur:"#38bdf8", diff:"Difficile", note:4, cours:[] },
  "Biophysique 2":        { id:"biophy2", icone:"onde",  couleur:"#3b82f6", diff:"Difficile", note:4, cours:[] },
  "Biochimie":            { id:"biochim", icone:"flask", couleur:"#a855f7", diff:"Moyen",     note:3, cours:[] },
  "Biologie et génétique":{ id:"biogen",  icone:"bio",   couleur:"#22c55e", diff:"Moyen",     note:3, cours:[] },
  "Santé publique":       { id:"sante",   icone:"stats", couleur:"#eab308", diff:"Moyen",     note:3, cours:[] },
  "Méthodologie":         { id:"methodo", icone:"livre", couleur:"#2dd4bf", diff:"Facile",    note:2, cours:[] }
};
