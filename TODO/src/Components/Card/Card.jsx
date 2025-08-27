import React, { useEffect, useState } from 'react';
import { deleteCard, toggleStateCard, updateCard } from '../../store';

import './Card.css'

export function Card({ card, dispatch }) {
  const [title, setTitle] = useState(card.title);
  const [details, setDetails] = useState(card.details);

  useEffect(() => {
    dispatch(updateCard({ id: card.id, params: { title, details } }));
  }, [title, details, card.id, dispatch ]);

  return (
    <div className={`card ${card.done ? 'done' : ''}`}>
      <input
        className="card-title-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Titre de la tâche"
      />
      <textarea
        className="card-details-input"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        placeholder="Détails..."
      />
      <div className="card-buttons">
        <button
          className="delete-button"
          onClick={() => dispatch(deleteCard(card.id))}
        >
          🗑 Supprimer
        </button>
        <button
          className="toggle-button"
          onClick={() => dispatch(toggleStateCard(card.id))}
        >
          {card.done ? '↩ Marquer comme non accomplie' : '✅ Marquer comme accomplie'}
        </button>
      </div>
    </div>
  );
}
