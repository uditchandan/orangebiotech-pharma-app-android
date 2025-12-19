import {SET_IS_LOGIN, SET_IS_TOKEN, IS_REGISTER} from './Constants';

export const setIsLoginRedux = item => ({
  type: SET_IS_LOGIN,
  payload: item,
});
export const setIsTokenRedux = item => ({
  type: SET_IS_TOKEN,
  payload: item,
});
export const setIsRegisterRedux = item => ({
  type: IS_REGISTER,
  payload: item,
});
