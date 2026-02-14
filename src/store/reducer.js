import { UPDATE_USER, RESET_USER } from './actionTypes';

const initialState = {
    user: {
        name: 'Guest User',
        email: 'guest@example.com',
        role: 'Viewer'
    }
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
        default:
            return state;
    }
};

export default reducer;
