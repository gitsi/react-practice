import { createStore, applyMiddleware } from 'redux';
import reducer from './reducer';

// Simple custom logger middleware to show how middleware works
const logger = store => next => action => {
    console.log('--- REDUX LOGGER ---');
    console.log('Action:', action.type);
    console.log('Prev State:', store.getState().user);
    const result = next(action);
    console.log('Next State:', store.getState().user);
    console.log('--------------------');
    return result;
};

const store = createStore(
    reducer,
    applyMiddleware(logger)
);

export default store;
