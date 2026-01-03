const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");
const GRID_SIZE = 960;

// for (let i = 0; i < 256; i++) {
//     const square = document.createElement("div");
//     square.classList.add("square");
//     square.addEventListener("mouseover", () => {
//         square.style.backgroundColor = "black";
//     });
//     container.appendChild(square);
// }

// create grid function
function createGrid(size) {
    // clear existing grid
    container.innerHTML = "";

    const squareSize = GRID_SIZE / size;

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "black";
        });

        container.appendChild(square);
    }
}
// button click event
resizeBtn.addEventListener("click", () => {
    let userSize = prompt("Enter number of squares per side (max 100):");

    userSize = Number(userSize);

    if (userSize > 0 && userSize <= 100) {
        createGrid(userSize);
    } else {
        alert("Please enter a number between 1 and 100");
    }
});

// initial 16x16 grid
createGrid(16);
