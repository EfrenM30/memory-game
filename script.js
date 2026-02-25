let images = [
    ["😑", "🙄", "🤯", "😑"],
    ["🥸", "🤯", "👻", "😩"],
    ["😩", "🥸", "🙄", "😡"],
    ["👻", "😏", "😡", "😏"]
];

let firstCell = null;
let firstRow = -1;
let firstCol = -1;
let matches = 0;
let attempts = 0;

function playGame(){
    let display = document.getElementById('content');
    let html = '<table>';

    for(let i = 0; i < images.length; i++){
        //nested loop
        // table tows
        html += "<tr>";
        for(let j = 0; j < images.length; j++){
            html += `<td onclick="cellClicked(this, ${i}, ${j})">?</td>`
        }
        html += "</tr>";
    }
    html += "</table>"
    display.innerHTML = html;

    firstCell = null;
    firstRow = -1;
    firstCol = -1;
    matches = 0;
    attempts = 0;
    displayStats();
    document.getElementById('message').innerHTML = "";
}

function cellClicked(cell, row, col){
    if(cell.innerHTML !== "?"){
        return;
    }
    cell.innerHTML = images[row][col];

    if(firstRow === -1){
        firstCell = cell;
        firstRow = row;
        firstCol = col;

        document.getElementById("message").innerHTML = "";
    }else{ 
        attempts++; 
        if(images[firstRow][firstCol] === images[row][col]){
            matches++;
            document.getElementById('message').innerHTML = "✔️ Match Found!";
    }else{
        firstCell.innerHTML = "?";
        cell.innerHTML = "?";
        document.getElementById('message').innerHTML = "❌ Try Again";
    }
    firstCell = null;
    firstRow = -1;
    firstCol = -1;
    displayStats();
}
}

function displayStats(){
    document.getElementById('stats').innerHTML = 
    `Matches : ${matches} | Attempts : ${attempts}`;
}