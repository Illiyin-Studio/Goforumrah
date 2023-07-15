import { createContext } from 'react';

const StateContext = createContext({ loggedIn: false }); // Set initial value to false or default value

export default StateContext;
