document.addEventListener("DOMContentLoaded", function(){

    const btnAv1 = document.getElementById("avantages1");
    const btnInc1 = document.getElementById("inconvenients1");
    const btnAv2 = document.getElementById("avantages2");
    const btnInc2 = document.getElementById("inconvenients2");

    const p1 = document.querySelector(".dispa1");
    const p2 = document.querySelector(".dispa2");
    const p3 = document.querySelector(".dispa3");
    const p4 = document.querySelector(".dispa4");
    
    btnAv1.addEventListener("click", function(){
        if(p1.style.display === "block"){
            p1.style.display = "none";
        }else{
            p1.style.display = "block";
        }
    });

    btnInc1.addEventListener("click", function(){
        if(p2.style.display === "block"){
            p2.style.display = "none";
        }else{
            p2.style.display = "block";
        }
    });

    btnAv2.addEventListener("click", function(){
        if(p3.style.display === "block"){
            p3.style.display = "none";
        }else{
            p3.style.display = "block";
        }
    });

    btnInc2.addEventListener("click", function(){
        if(p4.style.display === "block"){
            p4.style.display = "none";
        }else{
            p4.style.display = "block";
        }
    });

});