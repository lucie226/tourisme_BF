/* =====================================================
        TOURISME BURKINA FASO
        MAIN JAVASCRIPT COMPLET
===================================================== */



// ============================================
// BASE DES SITES TOURISTIQUES
// ============================================


const sitesTouristiques = [


{
nom:"Pics de Sindou",
region:"Cascades",
type:"Nature",
description:"Un paysage rocheux exceptionnel situé près de Banfora."
},


{
nom:"Cascades de Karfiguéla",
region:"Cascades",
type:"Nature",
description:"Des chutes magnifiques entourées d'une végétation luxuriante."
},


{
nom:"Ruines de Loropéni",
region:"Sud-Ouest",
type:"Patrimoine",
description:"Un site historique classé au patrimoine mondial de l'UNESCO."
},


{
nom:"Réserve de Nazinga",
region:"Centre-Sud",
type:"Faune",
description:"Une réserve connue pour ses éléphants et sa biodiversité."
},


{
nom:"Dômes de Fabédougou",
region:"Cascades",
type:"Paysage",
description:"Des formations rocheuses impressionnantes."
}


];








// ============================================
// MENU MOBILE
// ============================================


const menuToggle =
document.querySelector(".menu-toggle");


const navLinks =
document.querySelector(".nav-links");



if(menuToggle){


menuToggle.addEventListener("click",()=>{


navLinks.classList.toggle("active");


menuToggle.classList.toggle("open");


});


}




const links =
document.querySelectorAll(".nav-links a");



links.forEach(link=>{


link.addEventListener("click",()=>{


navLinks.classList.remove("active");


});


});









// ============================================
// MODE SOMBRE
// ============================================


const darkButton =
document.querySelector(".dark-mode");



if(darkButton){


darkButton.addEventListener("click",()=>{


document.body.classList.toggle("dark");



const icon =
darkButton.querySelector("i");



if(document.body.classList.contains("dark")){


icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");


}


else{


icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");


}



});


}









// ============================================
// COMPTEURS ANIMÉS
// ============================================


const counters =
document.querySelectorAll(".counter");



const speed = 200;



function startCounter(counter){



const target =
+counter.dataset.target;



let count = 0;



function update(){


const increment =
target / speed;



if(count < target){


count += increment;


counter.innerText =
Math.ceil(count);



setTimeout(update,10);



}


else{


counter.innerText = target;


}


}



update();



}







const observer =
new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


startCounter(entry.target);


observer.unobserve(entry.target);


}


});


},{
threshold:0.5
});





counters.forEach(counter=>{


observer.observe(counter);


});









// ============================================
// ANIMATION AU SCROLL
// ============================================


const elements =
document.querySelectorAll(
".stat-card, .why-card, .destination-card, .festival-card, .gallery-item"
);



const scrollObserver =
new IntersectionObserver((items)=>{


items.forEach(item=>{


if(item.isIntersecting){


item.target.classList.add("show");


}


});


},{
threshold:0.15
});




elements.forEach(element=>{


scrollObserver.observe(element);


});









// ============================================
// HEADER AU SCROLL
// ============================================


const header =
document.querySelector(".header");



window.addEventListener("scroll",()=>{


if(header){


if(window.scrollY > 80){


header.classList.add("scrolled");


}


else{


header.classList.remove("scrolled");


}


}



});









// ============================================
// RECHERCHE MENU PRINCIPAL
// ============================================


const searchBtn =
document.querySelector(".search-btn");



if(searchBtn){



searchBtn.addEventListener("click",()=>{



let searchBox =
document.querySelector(".menu-search-box");





if(!searchBox){



searchBox =
document.createElement("div");



searchBox.className =
"menu-search-box";



searchBox.innerHTML = `


<div class="search-container">


<input 
type="text"
id="globalSearch"
placeholder="Rechercher un site touristique...">



<button class="close-search">

<i class="fa-solid fa-xmark"></i>

</button>



<div id="globalResults"></div>


</div>



`;



document.body.appendChild(searchBox);






const input =
document.getElementById("globalSearch");



const results =
document.getElementById("globalResults");





input.addEventListener("keyup",()=>{



const value =
input.value.toLowerCase().trim();



results.innerHTML="";



if(value===""){

return;

}





const resultats =
sitesTouristiques.filter(site=>



site.nom.toLowerCase().includes(value)

||

site.region.toLowerCase().includes(value)

||

site.type.toLowerCase().includes(value)



);






if(resultats.length===0){


results.innerHTML = `

<p>
Aucun résultat trouvé
</p>

`;

return;


}





resultats.forEach(site=>{



results.innerHTML += `


<div class="global-result">


<h3>
${site.nom}
</h3>


<p>
📍 ${site.region}
</p>


<p>
${site.description}
</p>


</div>


`;



});



});







const close =
document.querySelector(".close-search");



close.addEventListener("click",()=>{


searchBox.remove();


});



}



});



}