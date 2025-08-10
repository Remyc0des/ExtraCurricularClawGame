// Declaring variables that select elements on the HTML page so that we can interact with the using code

var result = JSON.parse(sessionStorage.getItem("result"));
var playAgain_el = document.querySelector("#play-again")
var download_el = document.querySelector("#download")
var window_el = document.querySelector("#result-window")
var result_img_el = document.querySelector("#result-image")

var opportunityTitle = result ? result.title: null || "default Title"
var opportunityDescription = result ? result.description: null || "default Description"
var opportunityinstitution = result ? result.institution: null || "default institution"
var opportunitytags = result ? result.tags: null || "default tags"

// Pulls the winning result information from the previous page to this one


var title_el = document.querySelector ("#result-window h1")
var description_el = document.querySelector ("#result-window p")
var institution_el = document.querySelector ("#result-window h2")


// this function tells the page to load up with the winning result
function loadPage() {
    const template = document.querySelector('#opportunity-template');
    const content = template.content.cloneNode(true);
    
    content.querySelector("#opportunity-title").textContent = opportunityTitle;  // Fixed: Added # for ID selector
    content.querySelector("#opportunity-description").textContent = opportunityDescription;  // Fixed: Added # for ID selector
    content.querySelector("#opportunity-institution").textContent = opportunityinstitution;  // Fixed: Added # for ID selector
    const tagsList = content.querySelector("ul");
    if (result && result.tags) {
        result.tags.forEach(tag => {
            const li = document.createElement('li');
            li.textContent = tag;
            tagsList.appendChild(li);
        });
    }
    window_el.innerHTML = '';
    window_el.appendChild(content);
    window_el.style.opacity = "1"
    window_el.style.transform = "translateY(0px)"
    download_el.style.opacity = "1"
    playAgain_el.style.opacity = "1"
    
    console.log("result object:", result)
    console.log("opportunity title:", opportunityTitle)
}
    //result_img_el.src = `Assets/preview_imgs/preview${result}.png`
    


// this actually calls that loading function
loadPage();

// this tells the website to find the winning prize image and prompt the user to download if they hit the download button
download_el.addEventListener("click", () => {
    const link = document.createElement('a')
    link.href = `Assets/prize_imgs/prize${result}.jpeg` // this is where you can change the file type of the prize to something besides .jpeg
    link.download = `claw-machine-prize.jpeg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
})

// this tells the website to go back to the game page if the user hits the play again button
playAgain_el.addEventListener("click", ()=> {
    window.location.replace("game.html");
    window_el.style.opacity = "0"
    window_el.style.transform = "translateY(10px)"
    download_el.style.opacity = "0"
    playAgain_el.style.opacity = "0"
})