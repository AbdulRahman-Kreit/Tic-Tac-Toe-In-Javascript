let turn = "x";
let squares = [];
let title = document.querySelector('.title');

// Starting game function
function game(id) {
    let element = document.getElementById(id);
    if (turn === 'x' && element.innerHTML === '') {
        element.innerHTML = 'X';
        turn = 'o';
        title.innerHTML = "O turn";
    }
    else if (turn === 'o' && element.innerHTML === '') {
        element.innerHTML = 'O';
        turn = 'x';
        title.innerHTML = 'X turn';
    }

    winner();
}

// Winner detection function
function winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById(`item-${i}`).innerHTML;
    }

    // Horizontal
    if (squares[1] === squares[2] && squares[2] === squares[3] && squares[1] !== '') {
        title.innerHTML = `${squares[1]} Wins`;
        resetGame(1, 2, 3);
    }
    else if (squares[4] === squares[5] && squares[5] === squares[6] && squares[4] !== '') {
        title.innerHTML = `${squares[4]} Wins`;
        resetGame(4, 5, 6);
    }
    else if (squares[7] === squares[8] && squares[8] === squares[9] && squares[7] !== '') {
        title.innerHTML = `${squares[7]} Wins`;
        resetGame(7, 8, 9);
    }

    // Vertical
    else if (squares[1] === squares[4] && squares[4] === squares[7] && squares[1] !== '') {
        title.innerHTML = `${squares[1]} Wins`;
        resetGame(1, 4, 7);
    }
    else if (squares[2] === squares[5] && squares[5] === squares[8] && squares[2] !== '') {
        title.innerHTML = `${squares[2]} Wins`;
        resetGame(2, 5, 8);
    }
    else if (squares[3] === squares[6] && squares[6] === squares[9] && squares[3] !== '') {
        title.innerHTML = `${squares[3]} Wins`;
        resetGame(3, 6, 9);
    }

    // Diagonal
    else if (squares[1] === squares[5] && squares[5] === squares[9] && squares[1] !== '') {
        title.innerHTML = `${squares[1]} Wins`;
        resetGame(1, 5, 9);
    }
    else if (squares[3] === squares[5] && squares[5] === squares[7] && squares[3] !== '') {
        title.innerHTML = `${squares[3]} Wins`;
        resetGame(3, 5, 7);
    }
}

// Reset game function
function resetGame(num1, num2, num3) {
    document.getElementById(`item-${num1}`).style.backgroundColor = "#00ff04";
    document.getElementById(`item-${num2}`).style.backgroundColor = "#00ff04";
    document.getElementById(`item-${num3}`).style.backgroundColor = "#00ff04";

    setInterval(() => {
        title.innerHTML += '.';
    }, 1000);
    setTimeout(() => {
        location.reload()
    }, 4000);
}
