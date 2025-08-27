import { useState, useEffect } from "react";
import { scoresService } from "../../service";
import "./Scores.css";

export default function Scores({ setter }) {
    const [scores, setScores] = useState([]);
    const [visibleScores, setVisibleScores] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const getScores = async () => {
            const scoresData = await scoresService.getScores();
            setScores(scoresData);
            setVisibleScores(scoresData);
        };
        getScores();
    }, []);

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearch(query);

        const filtered = scores.filter(
            (s) =>
                s.player1.toLowerCase().includes(query) ||
                s.player2.toLowerCase().includes(query)
        );

        setVisibleScores(filtered);
    };

    const resetSearch = () => {
        setSearch("");
        setVisibleScores(scores);
    };

    const sortScores = () => {
        const sorted = [...visibleScores].sort((a, b) => b.wins - a.wins);
        setVisibleScores(sorted);
    };

    return (
        <div className="scores-container">
            <div className="scores-header">
                <h2>🏆 Tableau des Scores</h2>
                <button className="close-button" onClick={() => setter(false)}>✖</button>
            </div>

            <div className="search-bar">
                <input
                    type="text"
                    value={search}
                    onChange={handleSearch}
                    placeholder="Rechercher un joueur..."
                />
                <button onClick={resetSearch}>Réinitialiser</button>
                <button onClick={sortScores}>Trier par victoires</button>
            </div>

            <table className="scores-table">
                <thead>
                    <tr>
                        <th>❤️ Joueur 1</th>
                        <th>☢️ Joueur 2</th>
                        <th>Victoires</th>
                        <th>Défaites</th>
                        <th>Victoire la plus rapide</th>
                    </tr>
                </thead>
                <tbody>
                    {visibleScores.map((s, index) => (
                        s.wins >= s.looses
                            ? (
                                <tr key={index}>
                                    <td>{s.player1}</td>
                                    <td>{s.player2}</td>
                                    <td>{s.wins}</td>
                                    <td>{s.looses}</td>
                                    <td>{s.shortestWin}</td>
                                </tr>
                            )
                            :
                            (
                                <tr key={index}>
                                    <td>{s.player2}</td>
                                    <td>{s.player1}</td>
                                    <td>{s.looses}</td>
                                    <td>{s.wins}</td>
                                    <td>{s.shortestLoose}</td>
                                </tr>
                            )
                    ))}
                </tbody>
            </table>
        </div>
    );
}
