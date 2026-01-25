import { combineReducers } from 'redux';
import toursReducer from './ToursInventory/reducer';

const rootReducer = combineReducers({
  tours: toursReducer,
  // Add other reducers here as your app grows
});

export default rootReducer;