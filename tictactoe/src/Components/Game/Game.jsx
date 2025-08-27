import { useState, useEffect } from "react";
import "./Game.css";
import Row from "../Row/Row";
import clickSound from "../sounds/click.mp3";
import winSound from "../sounds/win.mp3";

export default function Game() {
    const [playerOne, setPlayerOne] = useState(localStorage.getItem("Player1") || "Player 1");
    const [playerTwo, setPlayerTwo] = useState(localStorage.getItem("Player2") || "Player 2");

    const [scoreP1, setScoreP1] = useState(Number(localStorage.getItem("ScoreP1")) || 0);
    const [scoreP2, setScoreP2] = useState(Number(localStorage.getItem("ScoreP2")) || 0);

    const [grid, setGrid] = useState([
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
    ]);

    const [currentPlayer, setCurrentPlayer] = useState('❤️');
    const [gameMessage, setGameMessage] = useState('');
    const [audio] = useState(new Audio(clickSound));
    const [audio1] = useState(new Audio(winSound));

    useEffect(() => {
        localStorage.setItem("Player1", playerOne);
        localStorage.setItem("Player2", playerTwo);
    }, [playerOne, playerTwo]);

    useEffect(() => {
        localStorage.setItem("ScoreP1", scoreP1.toString());
        localStorage.setItem("ScoreP2", scoreP2.toString());
    }, [scoreP1, scoreP2]);

    const handlePlayerOne = (e) => setPlayerOne(e.target.value);
    const handlePlayerTwo = (e) => setPlayerTwo(e.target.value);

    const resetGrid = () => {
        setGrid([
            ['', '', ''],
            ['', '', ''],
            ['', '', ''],
        ]);
        setCurrentPlayer('❤️');
    };

    const checkWinner = (grid, player) => {
        for (let i = 0; i < 3; i++) {
            if (grid[i][0] === player && grid[i][1] === player && grid[i][2] === player) return true;
            if (grid[0][i] === player && grid[1][i] === player && grid[2][i] === player) return true;
        }
        if (grid[0][0] === player && grid[1][1] === player && grid[2][2] === player) return true;
        if (grid[0][2] === player && grid[1][1] === player && grid[2][0] === player) return true;

        let isGridFull = true;
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                if (grid[i][j] === '') {
                    isGridFull = false;
                    break;
                }
            }
            if (!isGridFull) break;
        }

        if (isGridFull) {
            setGameMessage("Match nul !");
            resetGrid();
            return false;
        }

        return false;
    };

    const resetGame = () => {
        localStorage.setItem("Player1", "Player1");
        localStorage.setItem("Player2", "Player2");

        localStorage.setItem("ScoreP1", "0");
        localStorage.setItem("ScoreP2", "0");
        window.location.reload()
    };

    const handleClick = (index) => {
        const row = Math.floor(index / 3);
        const col = index % 3;

        if (grid[row][col] === '') {
            const newGrid = [...grid];
            newGrid[row][col] = currentPlayer;
            audio.play();
            setGrid(newGrid);

            if (checkWinner(newGrid, currentPlayer)) {
                const winnerName = currentPlayer === '❤️' ? playerOne : playerTwo;
                setGameMessage(`${currentPlayer} ${winnerName} a gagné !`);

                if (currentPlayer === '❤️') setScoreP1(prev => prev + 1);
                else setScoreP2(prev => prev + 1);

                resetGrid();
                audio1.play();
                return;
            }

            setCurrentPlayer(currentPlayer === '❤️' ? '☢️' : '❤️');
        }
    };

    return (
        <div className="GameMenu">
            <h1>TIC-TAC-TOE</h1>

            <div className="Menu">
                <div className="pseudo">
                    <span>Joueur ❤️: {playerOne} (Score: {scoreP1})</span>
                    <span>Joueur ☢️: {playerTwo} (Score: {scoreP2})</span>
                </div>
                <div className="pseudo-input">
                    <input
                        className="input-text"
                        type="text"
                        value={playerOne}
                        onChange={handlePlayerOne}
                        placeholder="Player 1"
                    />
                    <input
                        className="input-text"
                        type="text"
                        value={playerTwo}
                        onChange={handlePlayerTwo}
                        placeholder="Player 2"
                    />
                </div>
                <div className="Game">
                    {grid.map((row, index) => (
                        <Row key={index} cells={row} onClick={(cellIndex) => handleClick(index * 3 + cellIndex)} />
                    ))}
                </div>
                <div className="settings">
                    <span className="span-settings">
                        {!gameMessage && (
                            <span>
                                C'est au tour de : {currentPlayer} {currentPlayer === '❤️' ? playerOne : playerTwo}
                            </span>
                        )}
                        {gameMessage && <p>{gameMessage}</p>}
                        <a className="infos" onClick={resetGame}>RESET</a>
                        <a className="reload" href="./">REJOUER</a>
                    </span>
                </div>
            </div>
        </div>
    );
}
