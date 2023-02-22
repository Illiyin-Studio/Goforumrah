import { createSlice, Draft, PayloadAction } from '@reduxjs/toolkit';

export interface FlightState {
  departure: {
    from: string,
    to: string
  }
}

/**
 * Default state object with initial values.
 */
const initialState: FlightState = {
  departure: {
    from: '',
    to: ''
  }
} as const;

/**
 * Create a slice as a reducer containing actions.
 */
export const flightSlice = createSlice({
  name: 'flight',
  initialState,
  reducers: {
    setDeparture: (
      state: Draft<typeof initialState>,
      action: PayloadAction<typeof initialState.departure>
    ) => {
      console.log(state.departure);
      state.departure = action.payload;
    },
  },
});

// A small helper for `useSelector` function.
export const getFlightState = (state: { flight: FlightState }) => state.flight;

// Exports all actions
export const { setDeparture } = flightSlice.actions;

export default flightSlice.reducer;