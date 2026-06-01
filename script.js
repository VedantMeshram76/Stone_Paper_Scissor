let userscore = 0;
let compscore = 0;

let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let user_scorepara = document.querySelector("#user-score");
let comp_scorepara = document.querySelector("#comp-score");

const comp_choice_gen = () => {
    let arr = ["rock", "paper", "scissor"];
    let ranIdx = Math.floor(Math.random() * 3);
    return arr[ranIdx];

}

const userchoice = (userid) => {
    console.log("user choose : ", userid);
}

const draw = () => {
    console.log("Game Draw!");
    msg.innerText = "Game Draw!!";
    msg.style.backgroundColor = "black";
}

const showwinner = (userwin) => {

    if (userwin === true) {
        userscore++;
        user_scorepara.innerText = userscore;
        console.log("you win");
        msg.innerText = "You Win!";
        msg.style.backgroundColor = "green";
    }
    else {
        compscore++;
        comp_scorepara.innerText = compscore;
        console.log("Computer wins");
        msg.innerText = "Computer Wins";
        msg.style.backgroundColor = "red";
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {

        const userchoiceid = choice.getAttribute("id");
        userchoice(userchoiceid);
        comp_choice_gen();
        let comp_choice = comp_choice_gen();
        console.log("computer choice:", comp_choice);

        if (userchoiceid === comp_choice) {

            draw();
        }
        else {
            userwin = true;
            if (userchoiceid === "rock") {
                //comp = paper,scissor
                userwin = comp_choice == "paper" ? false : true;
                userwin = comp_choice == "rock" ? false : true;
            }
            else if (userchoiceid === "paper") {
                //comp = rock,scissor
                userwin = comp_choice == "rock" ? false : true;
                userwin = comp_choice == "scissor" ? false : true;
            }
            else {
                //comp = rock,paper
                userwin = comp_choice == "rock" ? false : true;
                userwin = comp_choice == "paper" ? false : true;
            }
            showwinner(userwin);
        }

    })
})