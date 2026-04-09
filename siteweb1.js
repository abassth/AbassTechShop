// 1. Mes données de produits 
const produits = [
    { id: 1, nom: "Casque Bluetooth", prix: 25000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 2, nom: "Montre Connectée", prix: 45000, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 3, nom: "Écouteurs Sport", prix: 12000, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400" },
    { id: 4, nom: "Clavier Mécanique RGB", prix: 35000, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400" },
    { id: 5, nom: "Routeur Wi-Fi 6 Pro", prix: 45000, img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400" },
    { id: 6, nom: "Écran 4K Incurvé", prix: 180000, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400" },
    { id: 7, nom: "Tablette Graphique", prix: 55000, img: "https://images.unsplash.com/photo-1542744094-24638eff58bb?w=400" },
    { id: 8, nom: "Appareil Photo Mirrorless", prix: 850000, img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400" },
    { id: 9, nom: "Drone de Voyage", prix: 300000, img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=400" },
    { id: 10, nom: "Console de Jeux Next-Gen", prix: 400000, img: "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400" },
];

let totalArticles = 0;
let montantTotal = 0;

const affichageCompteur = document.getElementById('cart-count');
const affichagePrixTotal = document.getElementById('total-price');
const listeProduits = document.getElementById('products-list');
const inputRecherche = document.getElementById('searchInput');

// 2. Fonction pour afficher la boutique
function afficherBoutique(filtre = "") {
    listeProduits.innerHTML = "";
    
    const resultats = produits.filter(p => 
        p.nom.toLowerCase().includes(filtre.toLowerCase())
    );

    resultats.forEach(p => {
        listeProduits.innerHTML += `
            <div class="product-card">
                <img src="${p.img}" alt="${p.nom}">
                <h3>${p.nom}</h3>
                <p class="price">${p.prix.toLocaleString()} FCFA</p>
                <button onclick="ajouterAuPanier(${p.prix})">Ajouter au panier</button>
            </div>
        `;
    });
}

// 3. Fonction pour gérer le panier
function ajouterAuPanier(prix) {
    totalArticles++;
    montantTotal += prix;
    
    // Mise à jour de l'affichage
    affichageCompteur.innerText = totalArticles;
    affichagePrixTotal.innerText = montantTotal.toLocaleString();
    
    // Animation visuelle comme dans ton code
    affichageCompteur.style.color = "#0071e3";
    affichageCompteur.style.fontWeight = "bold";
    setTimeout(() => {
        affichageCompteur.style.color = "inherit";
        affichageCompteur.style.fontWeight = "normal";
    }, 500);
}

// 4. Ecouteur pour la recherche en temps réel
inputRecherche.addEventListener('input', (e) => {
    afficherBoutique(e.target.value);
});

// Initialisation au chargement
afficherBoutique();