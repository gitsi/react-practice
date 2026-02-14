import { UPDATE_USER, RESET_USER } from './actionTypes';

export const updateUser = (userData) => ({
    type: UPDATE_USER,
    payload: userData
});

export const resetUser = () => ({
    type: RESET_USER
});
