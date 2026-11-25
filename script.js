const mainTopNav = document.getElementById("mainTopNav");
let currentTopNavButton = document.getElementById("homeDiv");
let topNavDivsDict = {}

for (let topNavButton of mainTopNav.children) {
    topNavDivsDict[topNavButton] = document.getElementById(topNavButton.id.replace("TopNav", "Div"))
    topNavButton.addEventListener("click", () => {
        currentTopNavButton.style.display = "None"
        currentTopNavButton = topNavDivsDict[topNavButton]
        currentTopNavButton.style.display = "Block"
    })
}

function switchNavIcon() {
    
}