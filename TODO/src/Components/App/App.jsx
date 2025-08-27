import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCard, wipeCards } from "../../store";
import { Card } from "..";

import './App.css';

const filterStates = [
  { index: 0, type: 'all', name: 'tout', title: 'Toutes les tâches' },
  { index: 1, type: 'done', name: 'les tâches accomplies', title: 'Tâches accomplies' },
  { index: 2, type: 'notDone', name: 'les tâches non accomplies', title: 'Tâches non accomplies' }
];

export function App() {
  const cards = useSelector(({ cards }) => cards);
  const dispatch = useDispatch();

  const [displayedCards, setDisplayedCards] = useState([]);
  const [filterState, setFilterState] = useState(filterStates[0]);

  useEffect(() => {
    switch (filterState.type) {
      case 'done':
        setDisplayedCards(cards.filter(card => card.done === true));
        break;
      case 'notDone':
        setDisplayedCards(cards.filter(card => card.done === false));
        break;
      default:
        setDisplayedCards(cards);
        break;
    }
  }, [cards, filterState]);

  const getNextFilter = () => {
    switch (filterState.type) {
      case 'all': return filterStates[1];
      case 'done': return filterStates[2];
      default: return filterStates[0];
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Ma Todo List</h1>
      <div className="button-wrapper">
        <button className="add-button" onClick={() => dispatch(addCard())}>
          ➕ Créer une tâche
        </button>
        <button className="filter-button" onClick={() => setFilterState(getNextFilter())}>
          🔎 Afficher {getNextFilter().name}
        </button>
        <button className="clear-button" onClick={() => dispatch(wipeCards())}>
          ❌ Vider la liste
        </button>
      </div>
      <h2 className="filter-title">{filterState.title}</h2>
      <div className="card-list">
        {displayedCards.map(card => (
          <Card key={card.id} card={card} dispatch={dispatch} />
        ))}
      </div>
    </div>
  );
}
