/* =====================================================
        TOURISME BURKINA FASO
        GALERIE LIGHTBOX
===================================================== */



// Récupération des images de galerie

const galleryImages =
document.querySelectorAll(".gallery-item img");




// Création de la fenêtre modal

const modal = document.createElement("div");

modal.className = "image-modal";



modal.innerHTML = `

<div class="modal-content">


<button class="modal-close">
<i class="fa-solid fa-xmark"></i>
</button>


<button class="modal-prev">
<i class="fa-solid fa-chevron-left"></i>
</button>


<img class="modal-image" src="" alt="">



<button class="modal-next">
<i class="fa-solid fa-chevron-right"></i>
</button>



</div>

`;



document.body.appendChild(modal);






const modalImage =
document.querySelector(".modal-image");


const closeButton =
document.querySelector(".modal-close");


const prevButton =
document.querySelector(".modal-prev");


const nextButton =
document.querySelector(".modal-next");






// Tableau des images

let images = [];


galleryImages.forEach(image=>{


    images.push(image.src);


});



let currentIndex = 0;







// Ouvrir image


galleryImages.forEach((image,index)=>{


    image.addEventListener("click",()=>{


        currentIndex=index;


        showImage();


        modal.classList.add("active");


    });


});







function showImage(){


    modalImage.src =
    images[currentIndex];


}







// Fermer


closeButton.addEventListener("click",()=>{


    modal.classList.remove("active");


});






// Cliquer en dehors

modal.addEventListener("click",(e)=>{


    if(e.target === modal){


        modal.classList.remove("active");


    }


});









// Image suivante


nextButton.addEventListener("click",()=>{


    currentIndex++;



    if(currentIndex >= images.length){


        currentIndex=0;


    }



    showImage();



});








// Image précédente


prevButton.addEventListener("click",()=>{


    currentIndex--;



    if(currentIndex < 0){


        currentIndex=images.length-1;


    }



    showImage();



});









// Touche clavier Echap


document.addEventListener("keydown",(e)=>{


    if(e.key==="Escape"){


        modal.classList.remove("active");


    }



});