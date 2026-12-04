const btnajouter = document.getElementById("ajouter");
const dialogAjouter = document.getElementById("dialogAjouter");
const dialogcart = document.getElementById("dialogcart");
const btnannuler = document.getElementById("annuler");
const carts = document.getElementById("les-cartes");
const total = document.getElementById("total");
const btnpush = document.getElementById("btnpush");

const nom = document.getElementById("nom");
const categorie = document.getElementById("categorie");
const exposition = document.getElementById("exposition");
const quantity = document.getElementById("quantite");
const price = document.getElementById("prix");
const image = document.getElementById("image");

const touts = document.getElementById("touts");
const Quantite = document.getElementById("Quantite");
const Valeur = document.getElementById("Valeur");
const critique = document.getElementById("critique");

const information = document.getElementById("information");
const more = document.getElementById("more");
const trieparcategory = document.getElementById("trieparcategory");

const trie = document.getElementById("trie");
const btnReinit = document.getElementById("btnReinit");
const meteosection = document.getElementById("meteo-section");
const metoebtn = document.getElementById("metoebtn");
meteosection.hidden = true;
        metoebtn.addEventListener("click", ()=>{
                if (meteosection.hidden === true)
                meteosection.hidden = false;
                 else
                meteosection.hidden = true;
        });

information.hidden = true;

more.addEventListener("click", () => {
        if (information.hidden === true)
                information.hidden = false;
        else
                information.hidden = true
});
btnajouter.addEventListener("click", () => {
        dialogAjouter.showModal();
});
btnannuler.addEventListener("click", () => {
        dialogAjouter.close();
        idModifier = null;
        formAjouter.reset()
});

const btnFermer = document.getElementById("btnFermer")

btnFermer.addEventListener("click", () => {
        dialogcart.close();
});

const annulerconfirmation = document.getElementById("annulerconfirmation");
const validconfirmation = document.getElementById("validconfirmation");
const confimation = document.getElementById("confimation");

const dialogmod = document.getElementById("dialogmod");
let editid = null;
let idModifier = null;

annulerconfirmation.addEventListener("click", () => {
        confimation.close();
});
validconfirmation.addEventListener("click", () => {
        Supprimer(editid)
        confimation.close()
});
const chercherByName = document.getElementById("filtre");


let plantes = [];

async function recupirationdata() {
        const response = await fetch("./plants.json");
        const data = await response.json();
        plantes = data.plants

        afficher(plantes)
        console.log(plantes);
        TableauDeBord();
        chercherByName.addEventListener("input", filter)
        colectCategorie();
        trieparcategory.addEventListener("change", filter)
        trie.addEventListener("change", filter)

}

function afficher(plantes) {

        carts.textContent = "";
        total.textContent = "Total : " + plantes.length;
        console.log(plantes);


        plantes.forEach(element => {

                const article = document.createElement("article");
                article.classList.add("flex", "flex-col", "items-center", "bg-white", "rounded-xl", "p-4", "border", "border-gray-300", "hover:shadow-xl")

                const img = document.createElement("img");
                img.src = element.image
                img.classList.add("w-full", "h-[160px]", "object-cover", "rounded-lg");

                article.append(img)

                const titre = document.createElement("h2");
                titre.textContent = element.name;
                titre.classList.add("font-extrabold", "text-lg", "mt-3");

                article.append(titre);

                const quantity = document.createElement("p");
                if (element.quantity <= 5) {
                        article.classList.add("border-2", "border-red-400");

                        const p = document.createElement("span");

                        p.textContent = " (Stock critique)";
                        p.classList.add("font-bold", "text-red-500");

                        quantity.textContent = element.quantity;
                        quantity.appendChild(p);
                }
                else {
                        quantity.textContent = element.quantity;
                }

                const prix = document.createElement("p");
                prix.classList.add("font-bold", "text-[#689F38]");
                prix.textContent = element.price + " DH";

                const div = document.createElement("div");
                div.classList.add("flex", "justify-between", "items-center", "w-full", "mt-3", "text-sm");

                div.append(quantity, prix);

                const divbtn = document.createElement("div");
                divbtn.classList.add("flex", "justify-end", "items-center", "w-full", "gap-3", "mt-6");

                const btnModifier = document.createElement("button");
                btnModifier.textContent = "Modifier";
                btnModifier.setAttribute("id", "btnModifier");
                btnModifier.classList.add("text-gray-500", "border", "border", "rounded-xl", "p-[6px]")
                btnModifier.addEventListener("click", (e) => {
                        e.stopPropagation();
                        dialogAjouter.showModal();
                        Modifier(element.id);
                });

                const btnSupprimer = document.createElement("button");
                btnSupprimer.textContent = "Supprimer"
                btnSupprimer.setAttribute("id", "btnSupprimer");
                btnSupprimer.classList.add("text-red-500", "border", "border", "rounded-xl", "p-[6px]")
                btnSupprimer.addEventListener("click", (e) => {
                        e.stopPropagation();
                        confimation.showModal();
                        editid = element.id;
                });

                divbtn.append(btnModifier, btnSupprimer)

                article.append(div, divbtn);
                carts.append(article);

                article.addEventListener("click", () => {

                        document.getElementById("detailTitre").textContent = element.name;

                        document.getElementById("detailImage").src = element.image;

                        document.getElementById("detailCategorie").textContent = element.category;

                        document.getElementById("detailExposition").textContent = element.exposition;

                        document.getElementById("detailQuantite").textContent = element.quantity;

                        document.getElementById("detailPrix").textContent = element.price;

                        dialogcart.showModal();
                })
        });

}

function ajouter() {

        if (idModifier) {

                const plante = plantes.find(element => element.id === idModifier)

                plante.name = nom.value;
                plante.category = categorie.value;
                plante.exposition = exposition.value;
                plante.quantity = Number(quantity.value);
                plante.price = Number(price.value);
                plante.image = image.value ? image.value : "./assets/image/image.jpg";
                console.log(plante);

                afficher(plantes);
                TableauDeBord();
                idModifier = null;
                formAjouter.reset();
                dialogmod.showModal();
                setTimeout(() => {
                        dialogmod.close();
                }, 500);


        }
        else {
                const plante = {
                        id: crypto.randomUUID(),
                        name: nom.value,
                        category: categorie.value,
                        exposition: exposition.value,
                        quantity: Number(quantity.value),
                        price: Number(price.value),
                        image: image.value ? image.value : "./assets/image/image.jpg"
                };

                plantes.unshift(plante);
                afficher(plantes);
                TableauDeBord();
                btnpush.textContent = "Ajouter"
                formAjouter.reset();
        }
        colectCategorie();


}

btnpush.addEventListener("click", (e) => {
        e.preventDefault();
        ajouter();
        dialogAjouter.close();
        TableauDeBord()
})
recupirationdata()


function TableauDeBord() {
        const references = plantes.length;
        touts.textContent = references;


        const QuantiteGlobale = plantes.reduce((prev, cuur) => prev + cuur.quantity, 0);
        Quantite.textContent = QuantiteGlobale;

        const ValeurFinanciereTotale = plantes.reduce((prev, cuur) => prev + cuur.quantity * cuur.price, 0);
        Valeur.textContent = ValeurFinanciereTotale + " DH";


        const StockCritique = plantes.filter(element => element.quantity <= 5).length;
        critique.textContent = StockCritique;

};

function Supprimer(id) {
        plantes = plantes.filter(element => element.id !== id);
        afficher(plantes);

        TableauDeBord();
        colectCategorie();
        dialogcart.close();
}

function Modifier(id) {
        let plante = plantes.find(plante => plante.id === id);

        nom.value = plante.name;
        categorie.value = plante.category;
        exposition.value = plante.exposition;
        quantity.value = plante.quantity;
        price.value = plante.price;
        image.value = plante.image;

        idModifier = plante.id;
        btnpush.textContent = "enregistrer"
        console.log(idModifier);

}

function filter() {

        const resultat = plantes.filter(e => {
                const Chercher = e.name.toLowerCase().includes(chercherByName.value.toLowerCase()) ||
                        (e.scientificName || "").toLowerCase().includes(chercherByName.value.toLowerCase());

                const categorie = trieparcategory.value === "tous" || e.category.toLowerCase().includes(trieparcategory.value.toLowerCase());

                return Chercher && categorie;
        });

        switch (trie.value) {
                case "nom-croissant":
                        resultat.sort((a, b) => a.name.localeCompare(b.name))
                        break;
                case "nom-decroissant":
                        resultat.sort((a, b) => b.name.localeCompare(a.name))
                        break;
                case "prix-croissant":
                        resultat.sort((a, b) => a.price - b.price)
                        break;
                case "prix-decroissant":
                        resultat.sort((a, b) => b.price - a.price)
                        break;
                case "quantite-croissant":
                        resultat.sort((a, b) => a.quantity - b.quantity)
                        break;
                case "quantite-decroissant":
                        resultat.sort((a, b) => b.quantity - a.quantity)
                        break;
        }
        if (resultat.length === 0) {

        carts.textContent = "";
        const emptyState = document.createElement("div");
        emptyState.classList.add("col-span-full","flex","flex-col","justify-center","items-center","w-full","min-h-[300px]","text-center");

        const titre = document.createElement("h2");
        titre.textContent = "Aucun resultat";
        titre.classList.add("text-xl", "font-bold", "text-gray-600");

        emptyState.append(titre);
        carts.append(emptyState);

        carts.classList.add("flex", "justify-center", "items-center");

} else {
    afficher(resultat);
}
}
btnReinit.addEventListener("click", () => {
        chercherByName.value = "";
        trie.value = "tous";
        trieparcategory.value = "tous";
        afficher(plantes);
});

function colectCategorie() {

        let categories = [];

        plantes.forEach(element => {
                if (!categories.includes(element.category)) {
                        categories.push(element.category);
                }
        });
        trieparcategory.textContent = "";
        const Tous = document.createElement("option");
        Tous.value = "tous";
        Tous.textContent = "tous";
        trieparcategory.append(Tous)

        categories.forEach(element => {

                const option = document.createElement("option");
                option.value = element;
                option.textContent = element;

                trieparcategory.append(option)
        });
};


// la partie de meteo ;

const ville = document.getElementById("ville");
const chercherMeteo = document.getElementById("chercherMeteo");
const nomville = document.getElementById("nom-ville");
const temperature = document.getElementById("temperature");
const precipitation = document.getElementById("precipitation");
const vent = document.getElementById("vent");
chercherMeteo.addEventListener("click", () => {

        if (ville.value.trim() === "") {
                console.log("Veuillez entrer une ville");
                return;
        }

        recupirationdeville();
});

let name = "";
let latitude = 0;
let longitude = 0;
let contry = "";

async function recupirationdeville() {

        try {

                const url = `https://geocoding-api.open-meteo.com/v1/search?name=${ville.value}&count=1&language=en&format=json`;

                const response = await fetch(url);

                if (!response.ok) {
                        throw new Error("Erreur lors de la récupération de la ville");
                }

                const data = await response.json();

                if (!data.results || data.results.length === 0) {
                        throw new Error("Ville introuvable !");
                }

                const element = data.results[0];

                latitude = element.latitude;
                longitude = element.longitude;
                name = element.name;
                contry = element.country;

                console.log(name, latitude, longitude, contry);

                await recupirationMeteo();

        } catch (error) {

                console.error("Erreur :", error.message);

        }
}

async function recupirationMeteo() {

        try {

                const url2 = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`;

                const response = await fetch(url2);

                if (!response.ok) {
                        throw new Error("Erreur lors de la récupération de la météo");
                }

                const data = await response.json();

                console.log(data.current);


                const current = data.current;

                nomville.textContent = `${name}, ${contry}`;

                temperature.textContent = `${current.temperature_2m} °C`;

                precipitation.textContent = `${current.precipitation} mm`;

                vent.textContent = `${current.wind_speed_10m} km/h`;

        } catch (error) {

                console.error("Erreur météo :", error.message);

        }
}
