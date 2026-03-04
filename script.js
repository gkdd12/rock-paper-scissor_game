const image = ["https://img.icons8.com/ios/100/hand-rock.png",
  "https://img.icons8.com/emoji/96/hand-with-fingers-splayed-emoji.png",
  "https://img.icons8.com/emoji/96/victory-hand-emoji.png"];

const moves = ['rock', 'paper', 'scissor'];

function reset(){
  for(let i=0;i<3;i++){
    document.getElementById(moves[i]).style.border = null;
  }
}

function select(playerChoice){
  reset();
  const resultID = document.getElementById('result');
  const buttonElement = document.getElementById(playerChoice);
  resultID.innerText = null;

  let a;
  if(playerChoice === 'rock'){
    a=0;
  }else if(playerChoice === 'paper'){
    a=1;
  }else if(playerChoice === 'scissor'){
    a=2;
  }
  
  let b = Math.floor(Math.random() * 3);
  const matrix = [
    [0, -1, 1],
    [1, 0, -1],
    [-1, 1, 0]
  ];

  const computerMove = moves[b];
  const computerContainer = document.getElementById('compterContainer');
  computerContainer.innerHTML = ''; 

  let imgc = document.createElement("img");
  imgc.src = image[b];
  imgc.style.width = "100px"; 
  computerContainer.appendChild(imgc);

  let br = document.createElement("br");
  computerContainer.appendChild(br);


  let p = document.createElement("p");
  p.id = "computerMove";
  p.innerText = "Computer chose " + computerMove;
  computerContainer.appendChild(p);

  if(matrix[a][b] === 0){
    resultID.innerText = "Draw!!";
    buttonElement.style.border = "5px solid purple";
    imgc.style.backgroundColor = "purple";
  }else if(matrix[a][b] === 1){
    resultID.innerText = "You Win";
    buttonElement.style.border = "5px solid green";
    imgc.style.backgroundColor = "red";
  }else{
    resultID.innerText = "You Lost";
    buttonElement.style.border = "5px solid red";
    imgc.style.backgroundColor = "green";
  }
}