import { UPDATE_USER, RESET_USER, FETCH_POSTS_REQUEST, FETCH_POSTS_SUCCESS, FETCH_POSTS_FAILURE } from './actionTypes';

const initialState = {
    user: {
        name: 'Guest User',
        email: 'guest@example.com',
        role: 'Viewer'
    },
    posts: [],
    loading: false,
    error: null
};

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case UPDATE_USER:
            return {
                ...state,
                user: { ...state.user, ...action.payload }
            };
        case RESET_USER:
            return initialState;
        case FETCH_POSTS_REQUEST:
            return {
                ...state,
                loading: true,
                error: null
            };
        case FETCH_POSTS_SUCCESS:
            return {
                ...state,
                loading: false,
                posts: action.payload
            };
        case FETCH_POSTS_FAILURE:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};

export default reducer;
