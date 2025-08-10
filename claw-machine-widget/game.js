// Declaring variables that select elements on the HTML page so that we can interact with the using code
var claw_el = document.querySelector("#claw")
var claw_hands_el = document.querySelector("#claw-hands")
var claw_rope_el = document.querySelector("#claw-rope")
var right_arrow_el = document.querySelector("#right-arrow")
var left_arrow_el = document.querySelector("#left-arrow")
var window_el = document.querySelector("#window")
var controls_el = document.querySelector("#controls")
var drop_el = document.querySelector("#drop")

//api calls 

const scholarlyAPI = 'http://192.168.1.137:5000/random_oppertunity'

function fetchoppurtunity() {
    console.log("attempting to fetch data...")
    return fetch(scholarlyAPI, {
        method: 'GET',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json'
        }
    }) 
        .then(response => {
            console.log('Response status:', response.status);
            if(!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
       .then(data => {
            console.log("Drawn opportunity data:", data);
            return data;
        })
        
      .catch(error => {
            console.error('Fetch Error:', error);
            return null;
        });

}
// DO NOT CHANGE THESE VARIABLES
// They set up the limits of the claw machine movement 
const MAX_X = 240;
const MIN_X = 0;
var xTransf = 0;

// OPTIONAL VARIABLES TO CHANGE
// You can set up the odds for specific prizes here, you just need to make sure that all the odds together sum to exactly 1
const RARE_ODDS =.005
const COMMON_ODDS = .1
const LOSING_ODDS = 1 - (RARE_ODDS + (COMMON_ODDS*7)) // we multiply by 7 because there are 7 prizes with common odds
var winningOdds = {0:RARE_ODDS,1:COMMON_ODDS,2:COMMON_ODDS,3:COMMON_ODDS,4:COMMON_ODDS,5:COMMON_ODDS,6:COMMON_ODDS,7:COMMON_ODDS,8:.295}

// this tells the claw how to move when someone presses the right arrow button on the page
right_arrow_el.addEventListener("click", (e) => {
    if (xTransf < MAX_X) {
        xTransf += 40
    }
    claw_el.style.transform = `translateX(${xTransf}px)`
    claw_hands_el.style.transform = `rotate(15deg)`
    setTimeout(()=> {claw_hands_el.style.transform = `rotate(0deg)`}, 500)
})

// this tells the claw how to move when someone presses the left arrow button on the page
left_arrow_el.addEventListener("click", (e) => {
    if (xTransf > MIN_X) {
        xTransf -= 40
    }
    claw_el.style.transform = `translateX(${xTransf}px)`
    claw_hands_el.style.transform = `rotate(-15deg)`
    setTimeout(()=> {claw_hands_el.style.transform = `rotate(0deg)`}, 500)

})

// this mimics the ovements above but if people on desktop are physically pressing the arrows on their keyboard
document.addEventListener("keydown", (e) => {
    var code = e.key;
    if (code == 'ArrowLeft') {
        // Left
        if (xTransf > MIN_X) {
            xTransf -= 40
        }
        claw_el.style.transform = `translateX(${xTransf}px)`
        claw_hands_el.style.transform = `rotate(-15deg)`
        setTimeout(()=> {claw_hands_el.style.transform = `rotate(0deg)`}, 500)
    }
    else if (code == 'ArrowRight') {
        // Right
        if (xTransf < MAX_X) {
            xTransf += 40
        }
        claw_el.style.transform = `translateX(${xTransf}px)`
        claw_hands_el.style.transform = `rotate(15deg)`
        setTimeout(()=> {claw_hands_el.style.transform = `rotate(0deg)`}, 500)
    }
    else if (code == 'ArrowDown' || code==" ") {
        // Down
        setTimeout(dropClaw, 500)
    }
})

// this tells the claw to drop when someone clicks the drop button of the page
drop_el.addEventListener("click", () => {
    setTimeout(dropClaw, 500)}
)

// this is telling the page how to animate the act of the claw dropping and then triggering the animation to pull up the prize
function dropClaw() {
    claw_rope_el.style.transform = `scale(1,4.9)`
    claw_hands_el.style.transform = `translateY(150px)`
    setTimeout(raiseClaw, 1000);
}

// this function selects the prize based on the odds we declared in the variables above
async function selectWinner() {
    const winnerdata = await fetchoppurtunity();
    console.log("winner data:", winnerdata)
    return winnerdata;
}
function randomcapsule(spec){
    // this is from the original project as the original version of the select winner function
    // I created a brand new function using the same logic in order to choose the capsule that comes up with the claw
    // the reason is we're not using this logic to select the "prize" drawn like in the original version
    // but the way the original code was set up this logic was also important to getting a capsule
    // so I kept it as a way of getting a random capsule but implementeed it in a way that no longer impacts the actual prize
    var i, sum=0, r=Math.random();
    for (i in spec) {
      sum += spec[i];
      if (r <= sum) return i;
    }
}

async function raiseClaw(){
    result = await selectWinner();
    capsule = randomcapsule(winningOdds)
    console.log("Result in raiseClaw:", result); 
    claw_hands_el.src = `Assets/machine_imgs/ball${capsule}.svg`
    claw_rope_el.style.transform = `scale(1,1)`
    claw_hands_el.style.transform = `translateY(0px)`
    console.log("drawn results:", result)
    // we kill some time waiting for the claw machine animation to wrap up    
    setTimeout(()=> {
        window_el.style.transform = "translateY(10px)"
        window_el.style.opacity = "0";
        controls_el.style.transform = "translateY(10px)"
        controls_el.style.opacity = "0";
    }, 1000)
    // then we go to the results page
    setTimeout(endGame, 2000);
}

function endGame(){
    // stores the winning number to the session storage so we can pull it on the results page
    if (result) {
        console.log("Setting result in sessionStorage:", result);
        sessionStorage.setItem("result", JSON.stringify(result));
        window.location.replace("results.html");
    } else {
        console.error("No result to store!");
    }
}
