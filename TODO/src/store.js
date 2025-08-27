import { configureStore, createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const cardsSlice = createSlice({
  name: 'cards',
  initialState: [],
  reducers: {
    addCard: (state) => { state.push({ id: uuidv4(), title: "Nouvelle tâche", details: "Sans description", done: false }) },
    deleteCard: (state, action) => {
      const index = state.findIndex(card => card.id === action.payload)
      if (index !== -1) {
        state.splice(index, 1)
      }
    },
    updateCard: (state, action) => {
      const { id, params } = action.payload;
      const index = state.findIndex(card => card.id === id)
      if (index !== -1) {
        state[index] = { ...state[index], ...params, ...state[index].done }
      }
    },
    toggleStateCard: (state, action) => {
      const index = state.findIndex(card => card.id === action.payload)
      if (index !== -1) {
        state[index].done = !state[index].done
      }
    },
    wipeCards: () => []
  },
});

export const { addCard, deleteCard, toggleStateCard, updateCard, wipeCards } = cardsSlice.actions;

export const store = configureStore({
  reducer: {
    cards: cardsSlice.reducer,
  },
  preloadedState: JSON.parse(localStorage.getItem("todo-list")) ?? undefined
});

store.subscribe(() => {
    localStorage.setItem("todo-list", JSON.stringify(store.getState()));
});
