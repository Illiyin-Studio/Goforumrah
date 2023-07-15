import { createContext } from 'react';

const DispatchContext = createContext<React.Dispatch<any>>(() => {}); // Update the type to React.Dispatch<any>

export default DispatchContext;
