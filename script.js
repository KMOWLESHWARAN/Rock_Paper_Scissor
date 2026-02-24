const gameContainer =document.querySelector(".container"),
userResult=document.querySelector(".user_result img"),
cupResult=document.querySelector(".cpu_result img"),
result = document.querySelector(".result"),
optionImages=document.querySelectorAll(".option_image"),
userScoreElement = document.getElementById("userScore"),
cpuScoreElement = document.getElementById("cpuScore");

let userScore = 0;
let cpuScore = 0;
let gameActive = true;

optionImages.forEach((image,index)=>{
    image.addEventListener("click",() =>{
        if (!gameActive) return;
        
        image.classList.add("active");
        optionImages.forEach((image2,index2) =>{
            
            index !== index2 && image2.classList.remove("active"); 
        });
        gameContainer.classList.add("start");
        let time=setTimeout(() =>{
            gameContainer.classList.remove("start");
            let imageSrc=image.querySelector("img").src;
            userResult.src=imageSrc;
            
            let randomNumber = Math.floor(Math.random()*3);
            let cpuImages =["images/rock.png","images/paper.png","images/scissors.png"];
            cupResult.src=cpuImages[randomNumber];
            let cpuValue=["R","P","S"][randomNumber];
            let userValue=["R","P","S"][index];
            let outcomes={
                RR: "Draw",
                RP: "Cpu",
                RS: "User",
                PP: "Draw",
                PR: "User",
                PS: "Cpu",
                SS: "Draw",
                SR: "User",
                SP: "Cpu"
            };
            let outComeValue=outcomes[userValue+cpuValue];
            
            if (outComeValue === "User") {
                userScore++;
                userScoreElement.textContent = userScore;
                result.textContent = "You Won This Round!";
            } else if (outComeValue === "Cpu") {
                cpuScore++;
                cpuScoreElement.textContent = cpuScore;
                result.textContent = "CPU Won This Round!";
            } else {
                result.textContent = "Match Draw";
            }
            
            // Check if someone reached 10 points
            if (userScore === 10) {
                result.textContent = "🎉 YOU WIN THE GAME! 🎉";
                gameActive = false;
            } else if (cpuScore === 10) {
                result.textContent = "💻 CPU WINS THE GAME! 💻";
                gameActive = false;
            }
            },200);
    });
});

function resetGame(){
    userResult.src = "./images/rock.png";
    cupResult.src = "./images/rock.png";
    result.textContent = "Let's Play";
    optionImages.forEach(image => image.classList.remove("active"));
    userScore = 0;
    cpuScore = 0;
    userScoreElement.textContent = userScore;
    cpuScoreElement.textContent = cpuScore;
    gameActive = true;
}
