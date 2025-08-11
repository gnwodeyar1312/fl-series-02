
let gscore = document.getElementById("gscore");
let hscore = document.getElementById("hscore");


let homeScore = 0;
let guestScore = 0;


function addPoints(team, points) {
    if (team === 'home') {
        homeScore += points;
        hscore.textContent = homeScore;
    } else if (team === 'guest') {
        guestScore += points;
        gscore.textContent = guestScore;
    }
}

function reset() {
    //  Show the winner based on current scores
    if (homeScore > guestScore) {
        window.alert("Home team won with " + homeScore + " points! Congratulations!🎖");
    } else if (guestScore > homeScore) {
        window.alert("Guest team won with " + guestScore + " points! Congratulations!🎖");
    } else if (homeScore > 0 || guestScore > 0) {
        // Only show tie message if there was actually a game played
        window.alert("It's a tie! Both teams scored " + homeScore + " points!🤝");
    }
    
    
    homeScore = 0;  
    guestScore = 0; 
    hscore.textContent = 0;
    gscore.textContent = 0;
}