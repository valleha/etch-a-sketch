const container = document.querySelector("body");
// const box = document.createElement("div");
// box.classList.add("dot");


//container.appendChild(box);
for (let i = 0; i < 256; i++){
        const box = document.createElement("div");
        box.id = "dot"+i;
    
        container.appendChild(box);

        document.getElementById("dot"+i).style.border = "1px solid black";
        document.getElementById("dot"+i).style.width = "25px";
        document.getElementById("dot"+i).style.height = "25px";
         document.getElementById("dot"+i).style.margin = "1px";

    };




