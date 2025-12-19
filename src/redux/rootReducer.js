import { combineReducers } from 'redux';
import cartReducer from './reducer/AddCart';
import { loginReducer } from './reducer/LoginReducer';

const rootReducer = combineReducers({
  cart: cartReducer,
  login: loginReducer,
});

export default rootReducer;
