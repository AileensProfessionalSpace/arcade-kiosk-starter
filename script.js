// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).

console.log("Connected!");

const player = {
    name:"Pixel Pat",
    tickets:120,
    isPlaying: true
};
console.log(player);
console.log(player.name);

console.log(document.title);
console.log( typeof document);

const tickets = document.getElementById("tickets");
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);

console.dir(tickets);

const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
const topPrize = document.querySelector(".prize");
console.log(topPrize.textContent);

console.dir(tickets);

// const coupon = document.querySelector("#coupon");
// if(coupon === null){
//  console.error("missing #coupon. Check the HTML.");
//  } else{
// console.error(`Coupon: ${coupon.textContent}`);
//  }

//Day 2

console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade";
//tickets.textContent = "150";
console.log(tickets.textContent + 10);
tickets.textContent = Number(tickets.textContent)+30;

statusBadge.textContent = "<strong>VIP</strong>";
statusBadge.innerHTML= "<strong>VIP</strong>";

console.log(statusBadge.textContent);
console.log(statusBadge.innerHTML);

tickets.textContent = Number(tickets.textContent)+50;

const prizeUnlocked = tickets.textContent;
if (prizeUnlocked >= 200){
    statusBadge.textContent = "Prize Unlocked!"
     topPrize.innerHTML = "<s>Gaint Panda Plush</s> SOLD OUT";
}
else{
    statusBadge.textContent= "Keep Playing!"

}



//Day 3

pageTitle.style.color = "00ff88";
pageTitle.style.backgroundColor = "000000";

tickets.classList.add("highlight");
console.log(tickets.classList.contains("highlight"));
tickets.classList.remove("highlight");
console.log(tickets.classList.contains("highlight"));

const theme = "light"
if(theme === "light"){
    document.body.classList.add("light");
} else{
    document.body.classList.remove("light");
}


const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const prizeList = document.getElementById("prize-list");
const newPrize = document.createElement("li");
newPrize.textContent = "Mystery Box";
prizeList.append(newPrize);

tickets.setAttribute("title", "Tickets you can spend");
console.log(tickets.getAttribute("id"));

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));

const themeButton = document.createElement("button");
themeButton.textContent = "Switch Theme";
themeButton.classList.add("theme-button");
header.append(themeButton);
themeButton.setAttribute("disabled","", "title","clicking comes next week");

const myLittlePonyCards = document.createElement("li");
myLittlePonyCards.textContent = "My Little Pony Cards";
myLittlePonyCards.classList.add("myLittlePonyCards","highlight");
prizeList.append(myLittlePonyCards);
myLittlePonyCards.setAttribute("title","Cost: 400 Tickets");

const domoPlush = document.createElement("li");
domoPlush.textContent = "Domo Plush";
domoPlush.classList.add("domoPlush","highlight");
prizeList.append(domoPlush);
domoPlush.setAttribute("Title","Cost:800 Tickets");

//Day 4
function sayHi() {
    console.log("Clicked!");
}

pageTitle.addEventListener("click",sayHi);

themeButton.removeAttribute("disabled");
themeButton.setAttribute("title","Switch light and dark");

function switchTheme(){
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")){
        badge.textContent = `Theme: Light`;
    } else {
        badge.textContent = `Theme: Dark`

    }
}
themeButton.addEventListener("click",switchTheme);

function glowOn(){
    tickets.classList.add("highlight");
}

function glowOff(){
    tickets.classList.remove("highlight")
}
tickets.addEventListener("mouseover",glowOn);
tickets.addEventListener("mouseout",glowOff);

function hideBanner(){
    banner,setAttribute("hidden","");

}
banner.addEventListener("dblclick",hideBanner);

const playerCard = document.querySelector(".player-card");
const ticketMachine = document.createElement("button");
ticketMachine.textContent = "+10 Tickets";
ticketMachine.setAttribute("type","button");
ticketMachine.classList.add("theme-button");
playerCard.append(ticketMachine);

function addTickets(){
    tickets.textContent = Number(tickets.textContent) +10;
    if(Number(tickets.textContent)>= 250){
        statusBadge.textContent ="Jackpot!";
    }else{
        statusBadge.textContent="Keep Playing!"
    }
}
ticketMachine.addEventListener("click", addTickets);