import { UPDATE_USER, RESET_USER, FETCH_POSTS_REQUEST, FETCH_POSTS_SUCCESS, FETCH_POSTS_FAILURE } from './actionTypes';

export const updateUser = (userData) => ({
    type: UPDATE_USER,
    payload: userData
});

export const resetUser = () => ({
    type: RESET_USER
});

export const fetchPosts = () => {
    return async (dispatch) => {
        dispatch({ type: FETCH_POSTS_REQUEST });
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            const data = await response.json();
            dispatch({ type: FETCH_POSTS_SUCCESS, payload: data });
        } catch (error) {
            dispatch({ type: FETCH_POSTS_FAILURE, payload: error.message });
        }
    };
};
