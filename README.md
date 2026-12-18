# Todo App (React + Redux)

Приложение для управления списком задач с авторизацией, фильтрацией и управлением состоянием на **классическом Redux** (`redux` + `react-redux`) без использования Redux Toolkit.![img.png](img.png)
## Стек

- **React** + **React Router**
- **Redux** (`legacy_createStore`, `combineReducers`) + **React Redux** (`Provider`, `useSelector`, `useDispatch`)
- **Axios** (взаимодействие с REST API и перехватчик для Bearer-токена)
- **Vite**
---

## Схема потока данных и файлов Redux

В Redux данные также движутся по **однонаправленному кругу**: компонент не меняет состояние напрямую, а отправляет Action через `useDispatch`. В отличие от классического Flux, здесь нет отдельного `Dispatcher` — эту роль берёт на себя сам `Store`, передавая текущее состояние и action в чистые функции-редьюсеры.

```text
┌────────────────────────────────────────────────────────────────────────────┐
│                                                                            │
│   ┌─────────────────────┐  1. Событие (клик / ответ API)                   │
│   │        View         │ ───────────────────────────────────┐             │
│   │ (React-компоненты / │                                    ▼             │
│   │   useTasksApi.js)   │                         ┌─────────────────────┐  │
│   └──────────▲──────────┘                         │   Action Creator    │  │
│              │  4. Ре-рендер через useSelector    │  (redux/actions.js) │  │
│              │     (внутри <Provider>)            └──────────┬──────────┘  │
│              │                        2. useDispatch(action) │             │
│              │                             { type, payload } ▼             │
│   ┌──────────┴──────────┐     3. Новый state      ┌─────────────────────┐  │
│   │        Store        │ ◄────────────────────── │      Reducers       │  │
│   │  (redux/store.js)   │   (combineReducers)     │ (redux/reducers.js) │  │
│   │ legacy_createStore  │                         │ tasks, auth, filter │  │
│   └─────────────────────┘                         └─────────────────────┘  │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘
```

### Пример пути данных (переключение фильтра задач)

1. Пользователь нажимает кнопку «Активные» в **`FilterButtons.jsx`** (View).
2. Вызывается `dispatch(setFilterAC('active'))` — функция из **`redux/actions.js`** создаёт объект `{ type: 'SET_FILTER', payload: 'active' }`, а `useDispatch()` отправляет его в store.
3. **`redux/store.js`** передаёт текущее состояние и action в корневой редьюсер (`combineReducers`), который прогоняет его через **`redux/reducers.js`** (`tasksReducer`, `authReducer`, `filterReducer`).
4. `filterReducer` распознаёт `'SET_FILTER'` и возвращает новый объект состояния `{ filter: 'active' }`, который сохраняется в **Store**.
5. **`TodolistPage.jsx`** подписан на эту ветку через `useSelector(state => state.filter.filter)` (благодаря `<Provider store={store}>` в `main.jsx`), получает новое значение и перерисовывает отфильтрованный список задач.


### Структура состояния в Store (`src/redux/store.js`)

Корневой редьюсер собран с помощью `combineReducers` и делит состояние на три независимые ветки:

```text
store (getState)
├── tasks  (tasksReducer)  ──► { tasks, isLoading, error }
├── auth   (authReducer)   ──► { isAuth, isCheckingAuth, username, isLoading, error }
└── filter (filterReducer) ──► { filter } // 'all' | 'active' | 'done'
```

---

## Пример Action

**Action** — это обычный JavaScript-объект, который описывает, *что именно* произошло в приложении. У него обязательно есть поле `type` и (при необходимости) полезная нагрузка `payload`.

Чтобы не собирать такие объекты вручную в компонентах, в `src/redux/actions.js` описаны **Action Creators** — функции, возвращающие готовый action:

```javascript
// Action Creator (src/redux/actions.js)
export const updateTaskAC = ({ id, title }) => ({
    type: 'UPDATE_TASK_TITLE',
    payload: { id, title },
});

export const setFilterAC = (filter) => ({
    type: 'SET_FILTER',
    payload: filter,
});
```

При вызове `updateTaskAC({ id: 5, title: 'Купить молоко' })` создаётся сам объект action, который затем передаётся в `dispatch`:

```javascript
{
    type: 'UPDATE_TASK_TITLE',
    payload: {
        id: 5,
        title: 'Купить молоко',
    },
}
```

---

## Пример Reducer

**Reducer** — это чистая функция `(state, action) => newState`. Она принимает текущую ветку состояния и action, а возвращает **новый** объект состояния, не мутируя исходный. Если `action.type` не относится к этому редьюсеру, ветка `default` возвращает прежний `state` без изменений.

Пример из `src/redux/reducers.js`:

```javascript
const initialValueTasks = {
    tasks: [],
    isLoading: false,
    error: null,
};

export const tasksReducer = (state = initialValueTasks, action) => {
    switch (action.type) {
        case 'CREATE_TASK':
            return { ...state, tasks: [action.payload, ...state.tasks] };
        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter((task) => task.id !== action.payload),
            };
        case 'UPDATE_TASK_TITLE':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id
                        ? { ...task, title: action.payload.title }
                        : task
                ),
            };
        case 'TOGGLE_TASK_STATUS':
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload
                        ? { ...task, completed: !task.completed }
                        : task
                ),
            };
        case 'SET_TASKS':
            return { ...state, tasks: action.payload };
        case 'DELETE_FINISHED_TASKS':
            return {
                ...state,
                tasks: state.tasks.filter((task) => !action.payload.has(task.id)),
            };
        case 'SET_ERROR':
            return { ...state, error: action.payload };
        case 'SET_IS_LOADING':
            return { ...state, isLoading: action.payload };
        default:
            return state;
    }
};
```
---

## Что делают `Provider`, `useSelector` и `useDispatch`

Библиотека `react-redux` связывает независимый от React Redux-store с деревом компонентов через три основных инструмента:

### `Provider`
Компонент-обёртка, который передаёт `store` через React Context всему приложению, чтобы любые вложенные компоненты могли обращаться к состоянию без проброса пропсов (*prop drilling*).

```jsx
// src/main.jsx
<Provider store="{store}">
    <App/>
</Provider>
```

### `useSelector`
Хук для **чтения** данных из Redux-store и подписки на их изменения. Принимает функцию-селектор `(state) => ...` и вызывает перерисовку компонента только тогда, когда изменилось именно выбранное значение.

```javascript
// src/TodolistPage.jsx
const filter = useSelector((state) => state.filter.filter);

// src/hooks/useTasksApi.js
const tasks = useSelector((state) => state.tasks.tasks);
```

### `useDispatch`
Хук, возвращающий ссылку на функцию `store.dispatch`. Через неё компоненты и хуки **отправляют actions** в store, запуская обновление состояния через редьюсеры.

```javascript
// src/FilterButtons.jsx
const dispatch = useDispatch();

const handleActiveTasksFilter = () => {
    dispatch(setFilterAC('active'));
};
```

---