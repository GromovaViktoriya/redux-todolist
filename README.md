# Todo App (Redux: Middleware, Redux Thunk и Side Effects)

Приложение для управления списком задач с авторизацией, фильтрацией и управлением состоянием на **классическом Redux** (`redux` + `react-redux` + `redux-thunk`) без использования Redux Toolkit.![img.png](img.png)
## Архитектура Redux: Middleware, Redux Thunk и Side Effects

### Зачем нужен middleware

**Middleware** — это промежуточный слой в Redux, который перехватывает каждый `action` в момент между вызовом `dispatch(action)` и попаданием этого экшена в `reducer`.

```text
dispatch(action) ──▶ [ middleware 1 ] ──▶ [ middleware 2 ] ──▶ reducer ──▶ новый state
```

Сам Redux по умолчанию умеет обрабатывать только синхронные обычные объекты (`{ type: '...' }`). Middleware расширяет эти возможности без изменения самих редюсеров. С его помощью решают задачи вроде:
- выполнения асинхронных запросов к API;
- логирования экшенов и изменений состояния;
- аналитики, обработки ошибок и синхронизации с `localStorage`;
- модификации, фильтрации или отмены экшенов до того, как они дойдут до редюсера.

---

### Как работает `redux-thunk`

`redux-thunk` — это middleware, который позволяет передавать в `dispatch()` не только обычные объекты экшенов, но и **функции** (thunks).

Как это происходит по шагам:
1. В компоненте вызывается `dispatch(fetchTasksThunk())`.
2. `fetchTasksThunk()` возвращает асинхронную функцию `(dispatch, getState) => { ... }`.
3. `redux-thunk` перехватывает переданный аргумент и проверяет его тип:
    - если это **функция**, middleware сам вызывает её, передавая внутрь `store.dispatch` и `store.getState`;
    - если это **обычный объект**, middleware просто пропускает его дальше через `next(action)`.
4. Внутри thunk-функции выполняется асинхронная логика (например, запрос к серверу), а по мере выполнения отправляются обычные синхронные экшены (`FETCH_START`, `FETCH_SUCCESS`, `SET_ERROR`), которые обновляют состояние в редюсере.

Упрощённая реализация `redux-thunk`:

```js
const thunkMiddleware = (store) => (next) => (action) => {
    if (typeof action === 'function') {
        return action(store.dispatch, store.getState);
    }

    return next(action);
};
```

---

### Пример собственного middleware (`loggerMiddleware`)

Ниже — пример пользовательского middleware, который логирует в консоль тип каждого экшена, состояние стора **до** его обработки и обновлённое состояние **после** работы редюсеров:

```js
export const loggerMiddleware = (store) => (next) => (action) => {
    console.group(`Action: ${action.type}`);
    console.log('Состояние до:', store.getState());

    const result = next(action);

    console.log('Состояние после:', store.getState());
    console.groupEnd();

    return result;
};
```

Подключение в `store`:

```js
import { legacy_createStore as createStore, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';
import { rootReducer } from './reducers';
import { loggerMiddleware } from './loggerMiddleware';

export const store = createStore(
    rootReducer,
    applyMiddleware(thunk, loggerMiddleware)
);
```

Ключевой момент — положение вызова `next(action)`: код до него читает старый `state`, сам вызов `next(action)` синхронно прогоняет экшен через редюсеры, а код после него уже видит обновлённое состояние.

---

### Почему side effects не пишут прямо в reducer

**Reducer должен быть чистой функцией (pure function)**: для одних и тех же `state` и `action` он всегда возвращает один и тот же новый `state`, ничего не мутируя и не взаимодействуя с внешним миром.

Побочные эффекты (HTTP-запросы, `setTimeout`, работа с `localStorage`, генерация случайных чисел или `Date.now()`) нельзя помещать в редюсер по нескольким причинам:

1. **Редюсер синхронен.** Redux ожидает, что редюсер сразу вернёт новый объект состояния. Если сделать редюсер `async`, он вернёт `Promise` вместо состояния и сломает стор.
2. **Предсказуемость и отладка.** Чистые редюсеры гарантируют, что состояние меняется только в ответ на конкретные экшены. Побочные эффекты нарушают это правило и ломают инструменты вроде Redux DevTools (например, перемотку состояния во времени — *time-travel debugging*).
3. **Простота тестирования.** Чистый редюсер легко проверять юнит-тестами: достаточно передать `state` и `action` и сравнить результат, не настраивая моки для сети, таймеров или браузерного хранилища.
4. **Разделение ответственности.** Редюсер отвечает исключительно за то, *как* обновляются данные в сторе, а асинхронную логику и общение с внешними сервисами берёт на себя слой middleware (например, `redux-thunk`).
