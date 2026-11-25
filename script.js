const mainTopNav = document.getElementById("mainTopNav");
let currentTopNavButton = document.getElementById("homeDiv");
let topNavDivsDict = {}

for (let topNavButton of mainTopNav.children) {
    topNavDivsDict[topNavButton.id] = document.getElementById(topNavButton.id.replace("TopNav", "Div"))
    console.log(topNavButton, topNavDivsDict[topNavButton])
    topNavButton.addEventListener("click", () => {
        currentTopNavButton.style.display = "None"
        currentTopNavButton = topNavDivsDict[topNavButton.id]
        currentTopNavButton.style.display = "Block"
    })
}

function switchNavIcon() {
    
}