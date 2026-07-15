import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "chat",

  interactions: [],

  currentInteraction: null,
};

const interactionSlice = createSlice({
  name: "interaction",

  initialState,

  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
    },

    addInteraction: (state, action) => {
      state.interactions.unshift(action.payload);
    },

    setInteractions: (state, action) => {
      state.interactions = action.payload;
    },

    setCurrentInteraction: (state, action) => {
      state.currentInteraction = action.payload;
    },

    clearCurrentInteraction: (state) => {
      state.currentInteraction = null;
    },
  },
});

export const {
  setMode,
  addInteraction,
  setInteractions,
  setCurrentInteraction,
  clearCurrentInteraction,
} = interactionSlice.actions;

export default interactionSlice.reducer;