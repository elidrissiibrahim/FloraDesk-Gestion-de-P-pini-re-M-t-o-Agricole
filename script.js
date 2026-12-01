const btnajouter = document.getElementById("ajouter");
const dialogAjouter = document.getElementById("dialogAjouter");
const btnannuler = document.getElementById("annuler");
const carts = document.getElementById("les-cartes");


let plantes =[];

async function recupirationdata(){
    await fetch("./plants.json").then(async(response)=>{
    data = await response.json();
    plantes  = data.plants

    afficher(plantes)
    console.log(plantes);
})
}
btnajouter.addEventListener("click", ()=>{
    dialogAjouter.showModal();
});
btnannuler.addEventListener("click" ,()=> {
    dialogAjouter.close();
});

function afficher(plantes){
    
    carts.textContent="";

    plantes.forEach(element=>{
        const article = document.createElement("article");
                article.classList.add("flex","flex-col","items-center","bg-white","rounded-xl","p-4","border","border-gray-300","hover:shadow-xl")
        
        const img = document.createElement("img");
                img.src= element.image
                img.classList.add("w-full","h-[160px]","object-cover","rounded-lg");

                article.append(img)

        const titre = document.createElement("h2");
                titre.textContent= element.name;
                titre.classList.add("font-extrabold","text-lg","mt-3");

                article.append(titre);

        const quantity = document.createElement("p");
                quantity.textContent =element.quantity;
               
        const prix = document.createElement("p");
                prix.classList.add("font-bold","text-[#689F38]");
                prix.textContent = element.price +" DH";

        const div = document.createElement("div");
                div.classList.add("flex","justify-between","items-center","w-full","mt-3","text-sm");

                div.append(quantity , prix);
                article.append(div)
                carts.append(article);
    });




        // <article class="flex flex-col items-center bg-white rounded-xl p-4 border border-gray-300 hover:shadow-xl">

        //         <img class="w-full h-[160px] object-cover rounded-lg" src="assets/image/image.jpg" alt="Menthe Verte">

        //         <h2 class="font-extrabold text-lg mt-3"> Menthe Verte </h2>

        //         <div class="flex justify-between items-center w-full mt-3 text-sm">
        //             <p>Quantity : 46 </p>
        //             <p class="font-bold text-[#689F38]"> 35 DH </p>
        //         </div>
        //     </article>
}
recupirationdata()