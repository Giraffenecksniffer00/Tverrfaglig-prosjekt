const mainTopNav = document.getElementById("mainTopNav");
let currentTopNavButton = document.getElementById("homeDiv");

const signUpLoginDiv = document.getElementById("signUpLoginDiv")
const signupDiv = document.getElementById("signupDiv")
const loginDiv = document.getElementById("loginDiv")
const mainSignupPage = document.getElementById("mainSignupPage")
const mainLoginPage = document.getElementById("mainLoginPage")

const searchbtn = document.getElementById("searchbtn")
const addbtn = document.getElementById("addbtn")
const searchDiv = document.getElementById("searchDiv")
const addItemsDiv = document.getElementById("addItemsDiv")

const saleReturnbtn = document.getElementById("saleReturnbtn")
const searchReturnbtn = document.getElementById("searchReturnbtn")

const calendar = document.getElementById("calendar")
const calendarButton10 = document.getElementById("active")
const plandayDiv = document.getElementById("plandayDiv")
const calendarReturnbtn = document.getElementById("calendarReturnbtn")

let topNavDivsDict = {}

let loggedIn = true

if (loggedIn) {
    mainTopNav.style.display = "Block"
    loginDiv.style.display = "None"
    signupDiv.style.display = "None"
    currentTopNavButton.style.display = "Block"
} else {
    signUpLoginDiv.display = "Block"
}

signupDiv.addEventListener("click", () => {
    loginDiv.style.display = "None"
    signupDiv.style.display = "None"
    mainSignupPage.style.display = "Block"
})

loginDiv.addEventListener("click", () => {
    loginDiv.style.display = "None"
    signupDiv.style.display = "None"
    mainLoginPage.style.display = "Block"
})

for (let topNavButton of mainTopNav.children) {
    topNavDivsDict[topNavButton.id] = document.getElementById(topNavButton.id.replace("TopNav", "Div"))

    topNavButton.addEventListener("click", () => {
        if (topNavDivsDict[topNavButton.id]) {
            currentTopNavButton.style.display = "None"
            currentTopNavButton = topNavDivsDict[topNavButton.id]
            currentTopNavButton.style.display = "Block"
        }
    })
}

searchbtn.addEventListener("click", () => {
    searchbtn.style.display = "None"
    addbtn.style.display = "None"
    searchDiv.style.display = "Block"
})

addbtn.addEventListener("click", () => {
    searchbtn.style.display = "None"
    addbtn.style.display = "None"
    addItemsDiv.style.display = "Block"
})

saleReturnbtn.addEventListener("click", () => {
    searchbtn.style.display = "Block"
    addbtn.style.display = "Block"
    addItemsDiv.style.display = "None"
})

searchReturnbtn.addEventListener("click", () => {
    searchbtn.style.display = "Block"
    addbtn.style.display = "Block"
    searchDiv.style.display = "None"
})

calendarButton10.addEventListener("click", () => {
    calendar.style.display = "None"
    plandayDiv.style.display = "Block"
})

calendarReturnbtn.addEventListener("click",  () => {
    calendar.style.display = "Block"
    plandayDiv.style.display = "None"
})