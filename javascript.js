const container = document.querySelector("body");
// const box = document.createElement("div");
container.id = "mainContainer";
document.getElementById("mainContainer").style.display = "flex";
document.getElementById("mainContainer").style.justifyContent = "space-evenly";
document.getElementById("mainContainer").style.flexWrap ="wrap";
document.getElementById("mainContainer").style.maxWidth = "450px";
document.getElementById("mainContainer").style.maxHeight = "450px";
document.getElementById("mainContainer").style.margin = "auto";
document.getElementById("mainContainer").style.marginTop = "50px";

//container.appendChild(box);
for (let i = 0; i < 256; i++){
        const box = document.createElement("div");
        box.id = "dot"+i;
    
        container.appendChild(box);

        document.getElementById("dot"+i).style.border = "1px solid black";
        document.getElementById("dot"+i).style.minWidth = "25px";
        document.getElementById("dot"+i).style.minHeight = "25px";
        document.getElementById("dot"+i).style.margin = "1px";
        document.getElementById("dot"+i).style.boxSizing = "border-box";

    };




