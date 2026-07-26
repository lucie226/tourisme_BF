/* =====================================================
        TOURISME BURKINA FASO
        RECHERCHE TOURISTIQUE
===================================================== */


const sitesTouristiques = [


{
nom:"Pics de Sindou",
region:"Cascades",
type:"Nature",
description:"Un paysage rocheux exceptionnel situé près de Banfora.",
image:"images/sites/sindou.jpg"
},


{
nom:"Cascades de Karfiguéla",
region:"Cascades",
type:"Nature",
description:"Des chutes magnifiques entourées d'une végétation luxuriante.",
image:"images/sites/karfiguela.jpg"
},


{
nom:"Ruines de Loropéni",
region:"Sud-Ouest",
type:"Patrimoine",
description:"Un site historique classé au patrimoine mondial de l'UNESCO.",
image:"images/sites/loropeni.jpg"
},


{
nom:"Réserve de Nazinga",
region:"Centre-Sud",
type:"Faune",
description:"Une réserve connue pour ses éléphants et sa biodiversité.",
image:"images/sites/nazinga.jpg"
},


{
nom:"Dômes de Fabédougou",
region:"Cascades",
type:"Paysage",
description:"Des formations rocheuses impressionnantes.",
image:"images/sites/fabedougou.jpg"
}


];




// Vérification avant exécution

const tourismSearch = document.querySelector(".tourism-search");



if(tourismSearch){



const searchInput =
tourismSearch.querySelector("input");


const searchButton =
tourismSearch.querySelector("button");




// Création résultat

const resultBox = document.createElement("div");


resultBox.className="search-results";


tourismSearch.appendChild(resultBox);






function rechercherSite(){


const recherche =
searchInput.value.toLowerCase().trim();



resultBox.innerHTML="";



if(recherche===""){


resultBox.style.display="none";

return;


}





const resultats =
sitesTouristiques.filter(site =>


site.nom.toLowerCase().includes(recherche)

||

site.region.toLowerCase().includes(recherche)

||

site.type.toLowerCase().includes(recherche)


);






if(resultats.length===0){


resultBox.innerHTML=`

<p>
Aucun site trouvé.
Essayez une autre recherche.
</p>

`;


}



else{


resultats.forEach(site=>{


resultBox.innerHTML += `


<div class="result-card">


<img src="${site.image}" alt="${site.nom}">


<div>


<h3>${site.nom}</h3>


<span>
📍 ${site.region}
</span>


<p>
${site.description}
</p>


</div>


</div>


`;



});



}



resultBox.style.display="block";



}







searchInput.addEventListener(
"keyup",
rechercherSite
);



searchButton.addEventListener(
"click",
rechercherSite
);



}

else{


console.log(
"Recherche ignorée : aucun bloc .tourism-search trouvé sur cette page"
);


}