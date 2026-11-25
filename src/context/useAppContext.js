import { useContext } from 'react';
import { AppContext } from './AppContextData';

export const useAppContext = () => useContext(AppContext);
