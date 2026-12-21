export const loggerMiddleware = (store) => (next) => (action) => {
    console.group(`Action: ${action.type}`);
    console.log('Состояние до:', store.getState());

    const result = next(action);

    console.log('Состояние после:', store.getState());
    console.groupEnd();

    return result
};