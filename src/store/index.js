import { createStore, applyMiddleware } from 'redux';
import reducer from './reducer';

// Simple custom logger middleware
const logger = store => next => action => {
    console.log('--- REDUX LOGGER ---');
    console.log('Action:', action.type);
    const result = next(action);
    console.log('Next State:', store.getState().user);
    console.log('--------------------');
    return result;
};

// Custom Thunk Middleware implementation
// This allows action creators to return a function instead of a plain object.
const thunk = store => next => action => {
    if (typeof action === 'function') {
        return action(store.dispatch, store.getState);
    }
    return next(action);
};

const store = createStore(
    reducer,
    applyMiddleware(thunk, logger)
);

export default store;
