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
const image = document.createElement("image");

const touts = document.getElementById("touts");
const Quantite = document.getElementById("Quantite");
const Valeur = document.getElementById("Valeur");
const critique = document.getElementById("critique");

const information = document.getElementById("information");
const more = document.getElementById("more");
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
});

const btnFermer = document.getElementById("btnFermer")

btnFermer.addEventListener("click", () => {
        dialogcart.close();
});

const annulerconfirmation = document.getElementById("annulerconfirmation");
const validconfirmation = document.getElementById("validconfirmation");
const confimation = document.getElementById("confimation")


let editid = null ;
annulerconfirmation.addEventListener("click", ()=>{
        confimation.close();
});
validconfirmation.addEventListener("click", ()=>{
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
         chercherByName.addEventListener("input" , ()=>{
                Chercher(plantes);
        })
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
                btnModifier.classList.add("text-gray-500","border","border","rounded-xl","p-[6px]")
                btnModifier.addEventListener("click", (e) => {
                        e.stopPropagation();
                        console.log("btnModifier");
                })

                const btnSupprimer = document.createElement("button");
                btnSupprimer.textContent = "Supprimer"
                btnSupprimer.setAttribute("id", "btnSupprimer");
                btnSupprimer.classList.add("text-red-500","border","border","rounded-xl","p-[6px]")
                btnSupprimer.addEventListener("click", (e) => {
                        e.stopPropagation();
                        confimation.showModal();
                                editid = element.id
        })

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
        formAjouter.reset();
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
        dialogcart.close();
}



function Chercher(data){
        const resultat = data.filter(e => e.name.toLowerCase().includes(chercherByName.value.toLowerCase()));
        afficher(resultat)
}
