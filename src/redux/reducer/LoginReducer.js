import {SET_IS_LOGIN, SET_IS_TOKEN, IS_REGISTER} from '../Constants';

const initialState = {
  isLogin: false,
  isToken: '',
  isRegister: false,
};

export const loginReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_IS_LOGIN:
      return {
        ...state,
        isLogin: action.payload,
      };
    case SET_IS_TOKEN:
      return {
        ...state,
        isToken: action.payload,
      };
    case IS_REGISTER:
      return {
        ...state,
        isRegister: action.payload,
      };
    default:
      return state;
  }
};
