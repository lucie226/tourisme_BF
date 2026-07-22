/* =====================================================
        TOURISME BURKINA FASO
        MAIN JAVASCRIPT
===================================================== */



// ============================================
// MENU MOBILE
// ============================================


const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");



if(menuToggle){


    menuToggle.addEventListener("click",()=>{


        navLinks.classList.toggle("active");


        menuToggle.classList.toggle("open");


    });


}






// Fermeture du menu après clic sur un lien


const links = document.querySelectorAll(".nav-links a");


links.forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


    });


});









// ============================================
// MODE SOMBRE
// ============================================


const darkButton = document.querySelector(".dark-mode");



if(darkButton){


darkButton.addEventListener("click",()=>{


    document.body.classList.toggle("dark");


    const icon = darkButton.querySelector("i");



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



const counters = document.querySelectorAll(".counter");



const speed = 200;





const startCounter = (counter)=>{


    const target = +counter.dataset.target;


    let count = 0;



    const update = ()=>{


        const increment = target / speed;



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









// Détection du scroll


const observer = new IntersectionObserver((entries)=>{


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



const elements = document.querySelectorAll(
".stat-card, .why-card, .destination-card, .festival-card, .gallery-item"
);





const scrollObserver = new IntersectionObserver((items)=>{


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
// HEADER CHANGE AU SCROLL
// ============================================



const header = document.querySelector(".header");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.classList.add("scrolled");


    }


    else{


        header.classList.remove("scrolled");


    }


});
