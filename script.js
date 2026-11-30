let plantes =[];

async function recupirationdata(){
    await fetch("./plants.json").then(async(response)=>{
    data = await response.json();
    plantes  = data.plants
    console.log(plantes);
})
}
recupirationdata()