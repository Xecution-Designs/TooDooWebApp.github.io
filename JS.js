// Ensuring the script fires
console.log("JS loaded.");

document.addEventListener("DOMContentLoaded", function() {
    const newButton = document.getElementById("new_button");
    var divCount = 0

        newButton.addEventListener("click", function(){
            if(divCount < 9) {
                console.log("Creating new note...");

                const newDiv = document.createElement("div");
                newDiv.setAttribute("id", "note");
                newDiv.style.width = "450px";
                newDiv.style.height = "450px";
                newDiv.style.backgroundColor = "#bf9f93";;
                newDiv.style.borderRadius = "15px";
                newDiv.style.display = "flex";
                newDiv.style.flexDirection = "column";
                newDiv.style.justifyContent = "center";
                newDiv.style.alignItems = "center";
                newDiv.style.boxShadow = "0px 10px 25px 10px";

                const newTitleForDiv = document.createElement("textarea");
                newTitleForDiv.setAttribute("placeholder", "Note title...")
                newTitleForDiv.style.resize = "none";
                newTitleForDiv.style.width = "400px";
                newTitleForDiv.style.height = "50px";
                newTitleForDiv.style.padding = "10px";
                newTitleForDiv.style.fontSize = "38px";
                newTitleForDiv.style.textAlign = "center";
                newTitleForDiv.style.borderRadius = "15px";
                newTitleForDiv.style.fontWeight = "bold";
                newTitleForDiv.style.backgroundColor = "#d8aaa4ff";

                const newTextForDiv = document.createElement("textarea");
                newTextForDiv.setAttribute("placeholder", "Add your notes here...")
                newTextForDiv.style.resize = "none";
                newTextForDiv.style.width = "400px";
                newTextForDiv.style.height = "300px";
                newTextForDiv.style.padding = "10px";
                newTextForDiv.style.margin = "10px 0px"
                newTextForDiv.style.fontSize = "20px";
                newTextForDiv.style.borderRadius = "15px";
                newTextForDiv.style.fontWeight = "bold";
                newTextForDiv.style.backgroundColor = "#d8aaa4ff";

                document.getElementById("notes_area").append(newDiv);
                newDiv.append(newTitleForDiv);
                newDiv.append(newTextForDiv);

                console.log(divCount);
                divCount++;
            };

            if(divCount >= 6) {
                console.log("Max notes reached.");
            };
            
        })
});

