/* =====================================================
        TOURISME BURKINA FASO
        RECHERCHE TOURISTIQUE
===================================================== */



// Base temporaire des sites touristiques


const sitesTouristiques = [


    {
        nom:"Pics de Sindou",
        region:"Cascades",
        type:"Nature",
        description:
        "Un paysage rocheux exceptionnel situé près de Banfora.",
        image:
        "images/sites/sindou.jpg"
    },



    {
        nom:"Cascades de Karfiguéla",
        region:"Cascades",
        type:"Nature",
        description:
        "Des chutes magnifiques entourées d'une végétation luxuriante.",
        image:
        "images/sites/karfiguela.jpg"
    },



    {
        nom:"Ruines de Loropéni",
        region:"Sud-Ouest",
        type:"Patrimoine",
        description:
        "Un site historique classé au patrimoine mondial de l'UNESCO.",
        image:
        "images/sites/loropeni.jpg"
    },



    {
        nom:"Réserve de Nazinga",
        region:"Centre-Sud",
        type:"Faune",
        description:
        "Une réserve connue pour ses éléphants et sa biodiversité.",
        image:
        "images/sites/nazinga.jpg"
    },



    {
        nom:"Dômes de Fabédougou",
        region:"Cascades",
        type:"Paysage",
        description:
        "Des formations rocheuses impressionnantes.",
        image:
        "images/sites/fabedougou.jpg"
    }



];









// Sélection des éléments


const searchInput =
document.querySelector(".tourism-search input");


const searchButton =
document.querySelector(".tourism-search button");







// Création de la fenêtre résultat


const resultBox = document.createElement("div");


resultBox.className="search-results";


document.querySelector(".tourism-search")
.appendChild(resultBox);









// Fonction recherche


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



        site.nom.toLowerCase()
        .includes(recherche)

        ||

        site.region.toLowerCase()
        .includes(recherche)

        ||

        site.type.toLowerCase()
        .includes(recherche)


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


            <article class="result-card">


                <img src="${site.image}"
                alt="${site.nom}">


                <div>


                <h3>
                ${site.nom}
                </h3>


                <span>
                📍 ${site.region}
                </span>


                <p>
                ${site.description}
                </p>


                </div>


            </article>


            `;


        });



    }




    resultBox.style.display="block";


}









// Événements


if(searchInput){


searchInput.addEventListener(
"keyup",
rechercherSite
);



searchButton.addEventListener(
"click",
rechercherSite
);



}