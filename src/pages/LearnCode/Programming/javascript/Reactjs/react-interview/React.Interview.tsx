import React, { useState, useMemo, useRef, useEffect } from 'react';

interface Question {
    id: number;
    level: 'beginner' | 'intermediate' | 'advanced';
    category: string;
    question: string;
    answer: string;
}

const ReactInterviewQuestions: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [copySuccess, setCopySuccess] = useState<string | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // ============================================================
    // 160+ INTERVIEW QUESTIONS — Beginner → Advanced
    // ============================================================
    const questions: Question[] = useMemo(() => [
        // ─── BEGINNER (1–55) ───
        {
            id: 1,
            level: 'beginner',
            category: 'Basics',
            question: 'What is React?',
            answer: 'React is an open-source, front-end JavaScript library for building user interfaces or UI components. It is maintained by Facebook and a community of individual developers and companies. React can be used as a base in the development of single-page or mobile applications.'
        },
        {
            id: 2,
            level: 'beginner',
            category: 'Basics',
            question: 'What is JSX?',
            answer: 'JSX stands for JavaScript XML. It is a syntax extension for JavaScript that allows you to write HTML-like code within JavaScript. JSX makes it easier to write and add HTML in React applications. Under the hood, JSX gets transpiled to React.createElement() calls.'
        },
        {
            id: 3,
            level: 'beginner',
            category: 'Components',
            question: 'What are the differences between functional and class components?',
            answer: 'Functional components are plain JavaScript functions that return JSX, while class components extend React.Component and have a render() method. Functional components use hooks for state and lifecycle, whereas class components use this.state and lifecycle methods like componentDidMount. Functional components are generally simpler and recommended for new code.'
        },
        {
            id: 4,
            level: 'beginner',
            category: 'Components',
            question: 'What is the difference between props and state?',
            answer: 'Props (short for properties) are read-only data passed from parent to child components. State is internal data managed within a component that can change over time. Props are immutable from the child\'s perspective, while state is mutable and can be updated using setState (class) or useState (functional).'
        },
        {
            id: 5,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the virtual DOM?',
            answer: 'The virtual DOM (VDOM) is a lightweight JavaScript representation of the real DOM. React uses it to improve performance by minimizing direct manipulations of the real DOM. When state changes, React creates a new virtual DOM tree, compares it with the previous one (diffing), and updates only the changed parts in the real DOM (reconciliation).'
        },
        {
            id: 6,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between controlled and uncontrolled components?',
            answer: 'In controlled components, form data is handled by React state. The input value is controlled by state and updates via onChange handlers. In uncontrolled components, form data is handled by the DOM itself, and you access values using refs. Controlled components are recommended for most cases as they provide more control and validation.'
        },
        {
            id: 7,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useState hook?',
            answer: 'useState is a React Hook that allows functional components to manage state. It returns an array with two elements: the current state value and a function to update it. The initial state is passed as an argument. Example: const [count, setCount] = useState(0);'
        },
        {
            id: 8,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useEffect hook?',
            answer: 'useEffect is a React Hook that lets you perform side effects in functional components. It runs after the component renders. You can control when it runs by passing a dependency array. With an empty array [], it runs only once after the initial render. With dependencies, it runs whenever those values change.'
        },
        {
            id: 9,
            level: 'beginner',
            category: 'Basics',
            question: 'What is a key prop and why is it important?',
            answer: 'The key prop is a special attribute used in React when rendering lists of elements. It helps React identify which items have changed, been added, or removed. Keys should be unique among siblings and stable (not changing over time). Using indexes as keys is discouraged if the list can reorder.'
        },
        {
            id: 10,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the children prop?',
            answer: 'The children prop is a special prop that allows you to pass JSX elements as content to a component. It enables component composition and makes components reusable. You access it via props.children, and it can be a string, element, array, or any renderable content.'
        },
        {
            id: 11,
            level: 'beginner',
            category: 'Basics',
            question: 'What is conditional rendering in React?',
            answer: 'Conditional rendering in React works the same way conditions work in JavaScript. You can use if statements, ternary operators, logical && operators, or switch statements to render different UI based on conditions. In JSX, you can use ternary or && for inline conditional rendering.'
        },
        {
            id: 12,
            level: 'beginner',
            category: 'Components',
            question: 'What are fragments in React?',
            answer: 'Fragments allow you to group multiple elements without adding extra nodes to the DOM. You can use <React.Fragment> or the shorthand <> </>. They are useful when you need to return multiple elements from a component without wrapping them in a div.'
        },
        {
            id: 13,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between state and props?',
            answer: 'State is internal and mutable, managed within the component. Props are external and immutable, passed from parent to child. State can be changed using setState or useState, while props are read-only and cannot be modified by the child component.'
        },
        {
            id: 14,
            level: 'beginner',
            category: 'Basics',
            question: 'What is React.StrictMode?',
            answer: 'React.StrictMode is a development-only tool that helps identify potential problems in an application. It activates additional checks and warnings for its descendants. It does not render any visible UI and is used to highlight unsafe lifecycle methods, legacy APIs, and unexpected side effects.'
        },
        {
            id: 15,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of ReactDOM.render()?',
            answer: 'ReactDOM.render() is the entry point for a React application. It renders a React element into the DOM at the specified container. It replaces the contents of the container with the rendered component. In React 18, createRoot is the recommended approach.'
        },
        {
            id: 16,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useContext hook?',
            answer: 'useContext is a React Hook that lets you subscribe to context changes. It accepts a context object (created with React.createContext) and returns the current context value. It eliminates the need for prop drilling by allowing components to access shared data directly.'
        },
        {
            id: 17,
            level: 'beginner',
            category: 'Basics',
            question: 'What is prop drilling?',
            answer: 'Prop drilling is the process of passing props through multiple levels of components that don\'t need the data themselves, just to reach a deeply nested component that does. It can make code harder to maintain. Solutions include Context API, composition, and state management libraries.'
        },
        {
            id: 18,
            level: 'beginner',
            category: 'Components',
            question: 'What are higher-order components (HOCs)?',
            answer: 'A higher-order component is a function that takes a component and returns a new component with additional props or functionality. It\'s a pattern for reusing component logic. HOCs are not part of the React API but are a pattern that emerges from React\'s compositional nature.'
        },
        {
            id: 19,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a component and a pure component?',
            answer: 'PureComponent is a base class that performs a shallow comparison of props and state to determine if a component should re-render. Regular Component does not implement shouldComponentUpdate and will re-render on every state change. PureComponent can improve performance by preventing unnecessary renders.'
        },
        {
            id: 20,
            level: 'beginner',
            category: 'Basics',
            question: 'What is React.memo?',
            answer: 'React.memo is a higher-order component that memoizes functional components. It prevents re-renders if the props haven\'t changed (shallow comparison). It\'s similar to PureComponent but for functional components. Use it to optimize performance for components that render often with the same props.'
        },
        {
            id: 21,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useRef hook?',
            answer: 'useRef is a React Hook that creates a mutable object that persists across renders. The object has a .current property that can hold any value. It\'s commonly used to access DOM elements directly, store previous values, or hold mutable data that shouldn\'t trigger re-renders when changed.'
        },
        {
            id: 22,
            level: 'beginner',
            category: 'Basics',
            question: 'What are synthetic events in React?',
            answer: 'Synthetic events are React\'s cross-browser wrapper around the browser\'s native events. They provide a consistent API across all browsers. React normalizes events so they behave identically across different browsers. Synthetic events are pooled for performance reasons in older versions.'
        },
        {
            id: 23,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a component and an element?',
            answer: 'A React element is a plain object that describes what you want to see on the screen (e.g., <div> or <MyComponent>). A component is a function or class that accepts props and returns a React element. Components are reusable, while elements are the actual descriptions of the UI.'
        },
        {
            id: 24,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of defaultProps?',
            answer: 'defaultProps is a property on a component class or function that allows you to set default values for props. If a parent component doesn\'t provide a prop, the default value will be used. This helps prevent undefined values and makes components more robust.'
        },
        {
            id: 25,
            level: 'beginner',
            category: 'Basics',
            question: 'What are React lifecycle methods in class components?',
            answer: 'Lifecycle methods are special methods in class components that get called at different phases of a component\'s life. Major ones include: componentDidMount (after mount), componentDidUpdate (after update), componentWillUnmount (before unmount), and shouldComponentUpdate (before update).'
        },
        {
            id: 26,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the render method in a class component?',
            answer: 'The render method is the only required method in a React class component. It returns the JSX that should be rendered to the DOM. The render method should be pure — it should not modify component state, and it should return the same result given the same props and state.'
        },
        {
            id: 27,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the difference between useEffect and useLayoutEffect?',
            answer: 'useEffect runs asynchronously after the browser has painted, so it doesn\'t block visual updates. useLayoutEffect runs synchronously before the browser paints, which can block visual updates but is useful for measuring DOM layout. useLayoutEffect is similar to componentDidMount and componentDidUpdate.'
        },
        {
            id: 28,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the children prop used for?',
            answer: 'The children prop allows components to receive and render arbitrary JSX content between their opening and closing tags. It enables powerful composition patterns. You can access it via props.children and it can be a single element, an array of elements, a string, or any renderable content.'
        },
        {
            id: 29,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of the displayName property?',
            answer: 'displayName is a string used in debugging messages. React uses it to name components in the React DevTools. If you don\'t set it, React infers the name from the function or class name. Setting displayName is useful for higher-order components to provide more meaningful names.'
        },
        {
            id: 30,
            level: 'beginner',
            category: 'Basics',
            question: 'What is a stateless component?',
            answer: 'A stateless component is a component that doesn\'t manage any internal state. It only receives props and renders UI based on them. Stateless components are typically functional components. They are simpler, easier to test, and more predictable than stateful components.'
        },
        {
            id: 31,
            level: 'beginner',
            category: 'Basics',
            question: 'What is a stateful component?',
            answer: 'A stateful component is a component that manages internal state. It can be a class component with this.state and this.setState, or a functional component using the useState hook. Stateful components can respond to user interactions, fetch data, and manage dynamic content.'
        },
        {
            id: 32,
            level: 'beginner',
            category: 'Hooks',
            question: 'What are custom hooks?',
            answer: 'Custom hooks are JavaScript functions that use React hooks to encapsulate reusable logic. They allow you to extract component logic into reusable functions. Custom hooks follow a naming convention of starting with "use". They can call other hooks and manage state, effects, and context.'
        },
        {
            id: 33,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a controlled and uncontrolled input?',
            answer: 'A controlled input has its value bound to React state and updates via onChange. An uncontrolled input stores its value in the DOM and you access it via refs. Controlled inputs provide more control and are preferred for most form scenarios as they enable validation and dynamic updates.'
        },
        {
            id: 34,
            level: 'beginner',
            category: 'Basics',
            question: 'What is React.Fragment and why use it?',
            answer: 'React.Fragment is a component that lets you group a list of children without adding extra nodes to the DOM. It\'s useful when returning multiple elements from a component. The shorthand syntax <> </> is also available. Using fragments avoids unnecessary wrapper divs and keeps the DOM clean.'
        },
        {
            id: 35,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of the React.cloneElement method?',
            answer: 'React.cloneElement is a method that clones a React element and returns a new element with modified props or children. It\'s commonly used in higher-order components or when you need to add props to children. It preserves the original element\'s type, key, and ref.'
        },
        {
            id: 36,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a component\'s props and its state?',
            answer: 'Props are read-only data passed from a parent component. State is internal data managed by the component itself. Props cannot be modified by the child component, while state can be updated using setState or useState. Both influence what a component renders.'
        },
        {
            id: 37,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useReducer hook?',
            answer: 'useReducer is a React Hook used for managing complex state logic. It\'s an alternative to useState when state transitions involve multiple sub-values or when the next state depends on the previous state. It takes a reducer function and an initial state, and returns the current state and a dispatch function.'
        },
        {
            id: 38,
            level: 'beginner',
            category: 'Basics',
            question: 'What are inline styles in React?',
            answer: 'Inline styles in React are written as JavaScript objects with camelCase property names. They are passed to the style attribute of a component. Example: <div style={{ backgroundColor: "blue", fontSize: "20px" }}>. Inline styles are scoped to the component and don\'t affect global styles.'
        },
        {
            id: 39,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between React.createElement and JSX?',
            answer: 'React.createElement is the underlying function that JSX compiles to. JSX is syntactic sugar that makes writing React elements more readable and intuitive. While JSX is preferred for most cases, React.createElement is useful when you need to dynamically create elements without using JSX.'
        },
        {
            id: 40,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of the shouldComponentUpdate method?',
            answer: 'shouldComponentUpdate is a lifecycle method in class components that lets you control whether a component should re-render. It receives nextProps and nextState as arguments and returns a boolean. Returning false prevents the re-render. It\'s used for performance optimization.'
        },
        {
            id: 41,
            level: 'beginner',
            category: 'Basics',
            question: 'What are refs in React?',
            answer: 'Refs provide a way to access DOM nodes or React elements created in the render method. They can be created using React.createRef (class) or useRef (functional). Refs are useful for managing focus, text selection, media playback, and integrating with third-party DOM libraries.'
        },
        {
            id: 42,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between using refs and state?',
            answer: 'Refs are used for accessing DOM nodes or storing mutable values that don\'t trigger re-renders. State is used for data that affects what the component renders and triggers re-renders when changed. Refs are mutable and don\'t cause re-renders, while state updates cause re-renders.'
        },
        {
            id: 43,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useCallback hook?',
            answer: 'useCallback is a React Hook that returns a memoized version of a callback function. It helps prevent unnecessary re-creation of functions on each render, which can optimize performance when passing callbacks to child components. It takes a function and a dependency array.'
        },
        {
            id: 44,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useMemo hook?',
            answer: 'useMemo is a React Hook that memoizes the result of a computation. It returns a memoized value that only changes when one of its dependencies changes. It\'s used to optimize expensive calculations and prevent them from running on every render. It takes a function and a dependency array.'
        },
        {
            id: 45,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between useMemo and useCallback?',
            answer: 'useMemo memoizes a computed value, while useCallback memoizes a function. useMemo returns the result of a function call, and useCallback returns the function itself. Both are used for performance optimization and accept a dependency array. Use useMemo for values and useCallback for functions.'
        },
        {
            id: 46,
            level: 'beginner',
            category: 'Basics',
            question: 'What is a pure component in React?',
            answer: 'A pure component is a component that always renders the same output for the same props and state. In React, PureComponent is a base class that implements shouldComponentUpdate with a shallow comparison. Functional components wrapped with React.memo also act as pure components.'
        },
        {
            id: 47,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the useEffect cleanup function?',
            answer: 'The useEffect cleanup function is a function returned from the useEffect callback. It runs before the component unmounts and before re-running the effect when dependencies change. It\'s used for cleaning up subscriptions, timers, event listeners, and other side effects to prevent memory leaks.'
        },
        {
            id: 48,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between shallow rendering and deep rendering?',
            answer: 'Shallow rendering renders a component only one level deep, not rendering child components. It\'s used for isolated unit testing. Deep rendering renders the full component tree, which is used for integration testing. React Testing Library encourages full rendering for more realistic tests.'
        },
        {
            id: 49,
            level: 'beginner',
            category: 'Basics',
            question: 'What are hooks in React?',
            answer: 'Hooks are functions that let you use React features in functional components. They were introduced in React 16.8. Hooks allow you to use state, lifecycle methods, context, and other React features without writing class components. Examples include useState, useEffect, useContext, etc.'
        },
        {
            id: 50,
            level: 'beginner',
            category: 'Basics',
            question: 'What are the rules of hooks?',
            answer: 'The rules of hooks are: 1) Only call hooks at the top level of your component or custom hook, never inside loops, conditions, or nested functions. 2) Only call hooks from React functional components or custom hooks, never from regular JavaScript functions. These rules ensure hooks are called in the same order on every render.'
        },
        {
            id: 51,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of the React DevTools?',
            answer: 'React DevTools is a browser extension that helps you inspect and debug React applications. It allows you to view the component tree, inspect props and state, profile performance, and see which components are re-rendering. It\'s an essential tool for React development and debugging.'
        },
        {
            id: 52,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a component\'s props and its context?',
            answer: 'Props are passed explicitly from parent to child components. Context is a way to pass data through the component tree without having to pass props down manually at every level. Context is useful for data that many components need, like theme or authentication. Props are more explicit and easier to track.'
        },
        {
            id: 53,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the purpose of the React.PureComponent?',
            answer: 'React.PureComponent is a base class that implements shouldComponentUpdate with a shallow prop and state comparison. It prevents unnecessary re-renders when props and state haven\'t changed. Use it for performance optimization, but be aware that it only does shallow comparisons, so nested objects may cause issues.'
        },
        {
            id: 54,
            level: 'beginner',
            category: 'Hooks',
            question: 'What is the useImperativeHandle hook?',
            answer: 'useImperativeHandle is a React Hook that customizes the instance value that is exposed when using refs with forwardRef. It allows you to control what methods or properties are accessible from a parent component. It\'s useful for exposing imperative APIs while keeping the internal implementation private.'
        },
        {
            id: 55,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between React and ReactDOM?',
            answer: 'React is the core library that provides the component system and hooks. ReactDOM is the package that provides DOM-specific methods for rendering React components in the browser. ReactDOM is responsible for rendering React elements to the DOM and managing the component tree in the browser.'
        },

        // ─── INTERMEDIATE (56–110) ───
        {
            id: 56,
            level: 'intermediate',
            category: 'State Management',
            question: 'What are the differences between Redux and Context API?',
            answer: 'Redux is a predictable state container for JavaScript apps that provides centralized state management with a strict unidirectional data flow. The Context API is a built-in React feature for passing data through the component tree. Redux is better for large, complex applications with frequent state updates, while Context is simpler and suitable for smaller apps or specific use cases like theme or authentication.'
        },
        {
            id: 57,
            level: 'intermediate',
            category: 'State Management',
            question: 'What are the principles of Redux?',
            answer: 'Redux has three core principles: 1) Single source of truth — the global state is stored in a single object tree within a single store. 2) State is read-only — the only way to change state is by emitting an action. 3) Changes are made with pure functions — reducers are pure functions that take the previous state and an action, and return the next state.'
        },
        {
            id: 58,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is a reducer in Redux?',
            answer: 'A reducer is a pure function that takes the current state and an action as arguments, and returns the new state. It specifies how the application\'s state changes in response to actions. Reducers must be pure functions — they should not mutate the state, perform side effects, or call non-pure functions.'
        },
        {
            id: 59,
            level: 'intermediate',
            category: 'State Management',
            question: 'What are Redux middleware and why are they used?',
            answer: 'Redux middleware is a function that intercepts actions before they reach the reducer. They are used for handling side effects, logging, crash reporting, making asynchronous API calls, and more. Middleware provides a way to extend Redux with custom functionality. Popular middleware includes Redux Thunk and Redux Saga.'
        },
        {
            id: 60,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is Redux Thunk?',
            answer: 'Redux Thunk is a middleware that allows you to write action creators that return a function instead of an action object. The thunk function can be used to delay the dispatch of an action or to dispatch only if a certain condition is met. It\'s commonly used for handling asynchronous operations like API calls.'
        },
        {
            id: 61,
            level: 'intermediate',
            category: 'State Management',
            question: 'What are the differences between Redux Thunk and Redux Saga?',
            answer: 'Redux Thunk is a simple middleware that uses functions (thunks) for async logic. Redux Saga is more powerful and uses ES6 generators for side effect management. Saga is better for complex async flows, cancellation, and testing. Thunk is simpler and easier to learn, while Saga offers more control for complex scenarios.'
        },
        {
            id: 62,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is the difference between Redux and MobX?',
            answer: 'Redux is a predictable state container with a strict unidirectional data flow and immutable state. MobX is a reactive state management library that uses observable state and automatic tracking of dependencies. Redux requires more boilerplate but offers better predictability. MobX is more flexible and requires less code for simple use cases.'
        },
        {
            id: 63,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is React Query and why use it?',
            answer: 'React Query is a data-fetching library that simplifies fetching, caching, synchronizing, and updating server state in React applications. It provides built-in caching, background refetching, stale-while-revalidate, pagination, and optimistic updates. It\'s often used as an alternative to Redux for server-state management.'
        },
        {
            id: 64,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is Zustand and how does it compare to Redux?',
            answer: 'Zustand is a small, fast, and scalable state management library that uses a simplified store API. It\'s simpler than Redux with less boilerplate and supports both synchronous and asynchronous actions. Zustand uses hooks for accessing state and doesn\'t require providers or reducers. It\'s a good alternative to Redux for smaller to medium-sized applications.'
        },
        {
            id: 65,
            level: 'intermediate',
            category: 'State Management',
            question: 'What is the difference between useSelector and useDispatch?',
            answer: 'useSelector is a React Redux hook that extracts data from the Redux store state. It subscribes to the store and re-renders when the selected data changes. useDispatch is a React Redux hook that returns a reference to the dispatch function from the Redux store. It\'s used to dispatch actions to update the state.'
        },
        {
            id: 66,
            level: 'intermediate',
            category: 'Routing',
            question: 'What is React Router?',
            answer: 'React Router is a popular routing library for React applications. It enables navigation and routing in single-page applications by managing the URL and rendering appropriate components. React Router provides components like BrowserRouter, Route, Switch, Link, and hooks like useNavigate, useParams, and useLocation.'
        },
        {
            id: 67,
            level: 'intermediate',
            category: 'Routing',
            question: 'What are the differences between BrowserRouter and HashRouter?',
            answer: 'BrowserRouter uses the HTML5 history API to keep the UI in sync with the URL. It requires server-side configuration to handle routes properly. HashRouter uses the hash part of the URL (window.location.hash) for routing. HashRouter doesn\'t require server configuration and works in older browsers, but creates less clean URLs.'
        },
        {
            id: 68,
            level: 'intermediate',
            category: 'Routing',
            question: 'What is the useParams hook?',
            answer: 'useParams is a React Router hook that returns an object of key/value pairs of URL parameters. It\'s used to access dynamic segments of the URL within a component rendered by a Route. For example, if the route is /users/:id, useParams() returns { id: "123" } for URL /users/123.'
        },
        {
            id: 69,
            level: 'intermediate',
            category: 'Routing',
            question: 'What is the useNavigate hook?',
            answer: 'useNavigate is a React Router hook that returns a function for programmatic navigation. It replaces the older useHistory hook. The navigate function can be called with a path to navigate to, and it can also accept options like replace: true to replace the current entry in the history stack.'
        },
        {
            id: 70,
            level: 'intermediate',
            category: 'Routing',
            question: 'What are protected routes in React?',
            answer: 'Protected routes are routes that require authentication or specific permissions to access. In React Router, they are typically implemented using a wrapper component that checks the authentication status and redirects to a login page if the user is not authenticated, or renders the target component if they are.'
        },
        {
            id: 71,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What are the rules for using hooks?',
            answer: 'The rules for using hooks are: 1) Only call hooks at the top level of a component or custom hook — never inside loops, conditions, or nested functions. 2) Only call hooks from React function components or custom hooks. 3) The order of hooks must be consistent across renders. ESLint plugin (eslint-plugin-react-hooks) enforces these rules.'
        },
        {
            id: 72,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the difference between useEffect and useLayoutEffect?',
            answer: 'useEffect runs asynchronously after the browser has painted, so it doesn\'t block visual updates. useLayoutEffect runs synchronously before the browser paints, which can block visual updates but is useful for measuring DOM layout. useLayoutEffect is similar to componentDidMount and componentDidUpdate in class components.'
        },
        {
            id: 73,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useMemo hook and when would you use it?',
            answer: 'useMemo is used to memoize expensive computations to avoid recalculating them on every render. It takes a function and a dependency array, and returns the memoized value. Use it when you have expensive calculations, complex data transformations, or when passing stable props to child components to prevent unnecessary re-renders.'
        },
        {
            id: 74,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useCallback hook and when would you use it?',
            answer: 'useCallback is used to memoize functions to avoid re-creating them on every render. It takes a function and a dependency array, and returns a memoized version of the function. Use it when passing callbacks to child components that rely on reference equality to prevent unnecessary re-renders.'
        },
        {
            id: 75,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useRef hook used for?',
            answer: 'useRef creates a mutable object that persists across renders. It has a .current property that can hold any value. Common uses include: accessing DOM elements directly, storing previous values, holding mutable data that shouldn\'t trigger re-renders, and implementing imperative APIs with useImperativeHandle.'
        },
        {
            id: 76,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useReducer hook and when would you use it?',
            answer: 'useReducer is used for managing complex state logic where state transitions involve multiple sub-values or when the next state depends on the previous state. It takes a reducer function and initial state, and returns state and a dispatch function. It\'s a good alternative to useState for state that involves complex logic or multiple sub-values.'
        },
        {
            id: 77,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useContext hook and when would you use it?',
            answer: 'useContext is used to access context values in functional components. It takes a context object and returns the current context value. Use it to avoid prop drilling when passing data through multiple component levels. Common use cases include theme, authentication, and language preferences.'
        },
        {
            id: 78,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the difference between useMemo and useRef?',
            answer: 'useMemo memoizes a computed value and recalculates when dependencies change. useRef stores a mutable value that persists across renders and doesn\'t trigger re-renders when changed. useMemo is for expensive computations, while useRef is for storing mutable data or DOM references.'
        },
        {
            id: 79,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What are custom hooks and how do you create them?',
            answer: 'Custom hooks are JavaScript functions that use React hooks to encapsulate reusable logic. They follow the naming convention "use" + something. To create one, define a function that uses one or more hooks and returns the data or functions needed. Custom hooks allow you to share logic across multiple components.'
        },
        {
            id: 80,
            level: 'intermediate',
            category: 'Performance',
            question: 'How does React optimize performance?',
            answer: 'React optimizes performance through several techniques: virtual DOM diffing and reconciliation to minimize DOM updates, lazy loading with React.lazy and Suspense, memoization with React.memo and useMemo, code splitting, and preventing unnecessary re-renders with shouldComponentUpdate or React.PureComponent. React also uses a Fiber architecture for incremental rendering.'
        },
        {
            id: 81,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is React.lazy and Suspense?',
            answer: 'React.lazy is a function that enables dynamic import of components, allowing you to split your code into smaller chunks that load on demand. Suspense is a component that wraps lazy-loaded components and displays a fallback UI while the component is loading. Together, they enable code splitting and improve initial load performance.'
        },
        {
            id: 82,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is code splitting in React?',
            answer: 'Code splitting is the practice of breaking your application bundle into smaller chunks that are loaded on demand. In React, this is achieved using dynamic import() with React.lazy and Suspense. Code splitting reduces the initial bundle size and improves load times by loading only the code needed for the current route or feature.'
        },
        {
            id: 83,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is the React Profiler and how is it used?',
            answer: 'The React Profiler is a performance measurement tool built into React DevTools that helps identify performance bottlenecks. It records render times and shows which components are taking the most time to render. You can use it to find components that need optimization by wrapping them with the <Profiler> component.'
        },
        {
            id: 84,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is memoization in React?',
            answer: 'Memoization is a performance optimization technique that caches the results of expensive function calls and returns the cached result when the same inputs occur again. In React, memoization is implemented via React.memo for components, useMemo for values, and useCallback for functions. It prevents unnecessary re-renders and recalculations.'
        },
        {
            id: 85,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is the difference between React.memo and useMemo?',
            answer: 'React.memo is a higher-order component that memoizes a component to prevent re-renders when props haven\'t changed. useMemo is a hook that memoizes a computed value. React.memo is for components, while useMemo is for values. React.memo does a shallow comparison of props, while useMemo recalculates only when dependencies change.'
        },
        {
            id: 86,
            level: 'intermediate',
            category: 'Performance',
            question: 'What are the common performance issues in React and how to fix them?',
            answer: 'Common performance issues include: unnecessary re-renders (fix with React.memo, useMemo, useCallback), large component trees (split into smaller components), expensive computations (use useMemo), large lists (use virtualization with react-window or react-virtualized), and blocking the main thread (use Web Workers or debounce/throttle).'
        },
        {
            id: 87,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is virtualization and when would you use it?',
            answer: 'Virtualization is a technique for rendering only the items that are visible in the viewport, rather than rendering the entire list. It\'s used for rendering large lists or tables to improve performance. Libraries like react-window and react-virtualized implement virtualization. Use virtualization when you have hundreds or thousands of items to render.'
        },
        {
            id: 88,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is the difference between throttling and debouncing?',
            answer: 'Throttling limits the rate at which a function is executed (e.g., once every 100ms). Debouncing delays the execution of a function until after a period of inactivity (e.g., wait 300ms after the last event). Throttling is used for scroll events, while debouncing is used for search inputs or resize events.'
        },
        {
            id: 89,
            level: 'intermediate',
            category: 'Lifecycle',
            question: 'What are the lifecycle methods in React class components?',
            answer: 'The lifecycle methods in class components are: componentDidMount (after mount), componentDidUpdate (after update), componentWillUnmount (before unmount), shouldComponentUpdate (before update), getSnapshotBeforeUpdate (before DOM update), and static getDerivedStateFromProps (before render). These methods allow you to run code at specific points in the component\'s life.'
        },
        {
            id: 90,
            level: 'intermediate',
            category: 'Lifecycle',
            question: 'How do lifecycle methods map to React hooks?',
            answer: 'componentDidMount maps to useEffect with an empty dependency array. componentDidUpdate maps to useEffect with dependencies. componentWillUnmount maps to the cleanup function returned from useEffect. shouldComponentUpdate maps to React.memo or useMemo. getDerivedStateFromProps maps to useState with conditional updates or useMemo.'
        },
        {
            id: 91,
            level: 'intermediate',
            category: 'Lifecycle',
            question: 'What is the difference between componentDidMount and useEffect?',
            answer: 'componentDidMount is a lifecycle method in class components that runs after the component is mounted. useEffect is a hook in functional components that can run after render, with the ability to control when it runs via dependencies. useEffect can also run after updates, while componentDidMount runs only once.'
        },
        {
            id: 92,
            level: 'intermediate',
            category: 'Lifecycle',
            question: 'What is the difference between componentWillUnmount and useEffect cleanup?',
            answer: 'componentWillUnmount is a lifecycle method in class components that runs before the component is unmounted and destroyed. The useEffect cleanup function is a function returned from useEffect that runs before the component unmounts and before re-running the effect. Both are used for cleaning up side effects like subscriptions and timers.'
        },
        {
            id: 93,
            level: 'intermediate',
            category: 'Context',
            question: 'How does the React Context API work?',
            answer: 'The React Context API provides a way to share data across the component tree without prop drilling. It works by creating a context with React.createContext, providing a value with a Provider component, and consuming it with useContext or Context.Consumer. Context is ideal for global data like theme, authentication, and language.'
        },
        {
            id: 94,
            level: 'intermediate',
            category: 'Context',
            question: 'What are the limitations of React Context?',
            answer: 'React Context has limitations: 1) It can cause unnecessary re-renders when the context value changes, affecting all consuming components. 2) It\'s not optimized for high-frequency updates or large amounts of data. 3) It doesn\'t have built-in memoization. 4) It\'s not a complete state management solution — consider Redux or Zustand for complex state.'
        },
        {
            id: 95,
            level: 'intermediate',
            category: 'Context',
            question: 'How can you optimize React Context performance?',
            answer: 'To optimize Context performance: 1) Split contexts by domain (e.g., ThemeContext, AuthContext) to avoid unnecessary re-renders. 2) Memoize context values with useMemo. 3) Use useReducer with context for complex state. 4) Use React.memo on consuming components. 5) Consider using a state management library for large applications.'
        },
        {
            id: 96,
            level: 'intermediate',
            category: 'Forms',
            question: 'How do you handle forms in React?',
            answer: 'Forms in React can be handled using controlled components (state manages form values) or uncontrolled components (DOM manages form values). Controlled components are preferred for most cases as they provide validation, dynamic updates, and better control. Use useState for simple forms and useReducer or libraries like Formik or React Hook Form for complex forms.'
        },
        {
            id: 97,
            level: 'intermediate',
            category: 'Forms',
            question: 'What is React Hook Form and why use it?',
            answer: 'React Hook Form is a library for building performant forms in React with minimal re-renders. It uses refs instead of state for form validation, reducing re-renders. It provides built-in validation, error handling, and integration with UI libraries. It\'s a popular alternative to Formik for performance-critical forms.'
        },
        {
            id: 98,
            level: 'intermediate',
            category: 'Forms',
            question: 'What is the difference between Formik and React Hook Form?',
            answer: 'Formik is a comprehensive form library that uses state management for form data, causing more re-renders. React Hook Form uses uncontrolled components and refs, resulting in better performance with fewer re-renders. React Hook Form is generally faster and more lightweight, while Formik has a larger ecosystem and more built-in features.'
        },
        {
            id: 99,
            level: 'intermediate',
            category: 'Error Handling',
            question: 'What are error boundaries in React?',
            answer: 'Error boundaries are React components that catch JavaScript errors anywhere in their child component tree and display a fallback UI instead of crashing the whole application. They are class components that implement componentDidCatch or static getDerivedStateFromError. Error boundaries are used for handling rendering errors, not event handlers or async code.'
        },
        {
            id: 100,
            level: 'intermediate',
            category: 'Error Handling',
            question: 'How do you handle errors in React applications?',
            answer: 'Errors in React can be handled using: 1) Error boundaries for rendering errors. 2) Try-catch for event handlers and async code. 3) Global error handlers (window.onerror, unhandledrejection). 4) Server-side logging. 5) User-friendly error messages. 6) Error tracking services like Sentry or LogRocket for production monitoring.'
        },
        {
            id: 101,
            level: 'intermediate',
            category: 'Error Handling',
            question: 'What is the difference between componentDidCatch and getDerivedStateFromError?',
            answer: 'componentDidCatch is a lifecycle method that is called when an error is caught in a child component. It\'s used for side effects like logging errors. getDerivedStateFromError is a static method that is called when an error is caught and is used to update state to display a fallback UI. Both are used in error boundaries.'
        },
        {
            id: 102,
            level: 'intermediate',
            category: 'Testing',
            question: 'What are the different types of testing in React?',
            answer: 'React testing includes: 1) Unit testing — testing individual components or functions. 2) Integration testing — testing interactions between components. 3) End-to-end (E2E) testing — testing the full application flow. 4) Snapshot testing — capturing and comparing component output. Tools include Jest, React Testing Library, Enzyme, and Cypress.'
        },
        {
            id: 103,
            level: 'intermediate',
            category: 'Testing',
            question: 'What is React Testing Library and why use it?',
            answer: 'React Testing Library (RTL) is a testing library that encourages testing components as users would interact with them. It provides utilities to query the DOM in the same way users would (by text, role, placeholder, etc.). RTL focuses on testing behavior rather than implementation details, making tests more maintainable and less brittle.'
        },
        {
            id: 104,
            level: 'intermediate',
            category: 'Testing',
            question: 'What is the difference between React Testing Library and Enzyme?',
            answer: 'React Testing Library (RTL) focuses on testing from the user\'s perspective and avoiding testing implementation details. Enzyme provides a more flexible API that allows shallow rendering and testing component internals. RTL is now the recommended approach by the React team, while Enzyme is less maintained and has compatibility issues with newer React versions.'
        },
        {
            id: 105,
            level: 'intermediate',
            category: 'Testing',
            question: 'What are the benefits of writing tests for React applications?',
            answer: 'Benefits include: 1) Catching bugs early in development. 2) Improving code quality and maintainability. 3) Providing documentation for how components should work. 4) Enabling confident refactoring. 5) Reducing regression issues. 6) Improving developer productivity. 7) Building confidence in the application\'s reliability.'
        },
        {
            id: 106,
            level: 'intermediate',
            category: 'Testing',
            question: 'What is Jest and how is it used with React?',
            answer: 'Jest is a JavaScript testing framework developed by Facebook. It\'s commonly used with React for running unit tests, integration tests, and snapshot tests. Jest provides test runners, assertion libraries, mocking, and code coverage reporting. It works seamlessly with React and is the default test runner in Create React App.'
        },
        {
            id: 107,
            level: 'intermediate',
            category: 'SSR',
            question: 'What is Server-Side Rendering (SSR) in React?',
            answer: 'Server-Side Rendering (SSR) is the process of rendering React components on the server and sending the generated HTML to the client. This improves initial load performance, SEO, and provides a better user experience. SSR is implemented using frameworks like Next.js or custom setups with ReactDOMServer. It\'s especially useful for content-heavy applications.'
        },
        {
            id: 108,
            level: 'intermediate',
            category: 'SSR',
            question: 'What are the differences between SSR, CSR, and SSG?',
            answer: 'CSR (Client-Side Rendering) renders the application in the browser using JavaScript. SSR (Server-Side Rendering) renders HTML on the server and sends it to the client. SSG (Static Site Generation) generates HTML at build time. CSR is fast after load but poor for SEO. SSR and SSG are better for SEO and initial load performance.'
        },
        {
            id: 109,
            level: 'intermediate',
            category: 'SSR',
            question: 'What is Next.js and what are its key features?',
            answer: 'Next.js is a React framework that provides server-side rendering, static site generation, and routing out of the box. Key features include: automatic code splitting, file-based routing, API routes, middleware, server components, static generation (SSG), server-side rendering (SSR), incremental static regeneration (ISR), and built-in CSS support.'
        },
        {
            id: 110,
            level: 'intermediate',
            category: 'SSR',
            question: 'What is the difference between Next.js and Create React App?',
            answer: 'Create React App (CRA) is a zero-configuration tool for building client-side React applications with client-side rendering. Next.js is a framework that provides SSR, SSG, routing, and other features out of the box. Next.js offers better SEO, faster initial loads, and more flexibility, while CRA is simpler and easier to get started with for client-side-only applications.'
        },

        // ─── ADVANCED (111–164) ───
        {
            id: 111,
            level: 'advanced',
            category: 'Architecture',
            question: 'What is the React Fiber architecture?',
            answer: 'React Fiber is a complete rewrite of React\'s reconciliation algorithm introduced in React 16. It enables incremental rendering, better support for concurrent mode, and improved performance. Fiber breaks rendering work into units that can be paused, aborted, or prioritized. It allows React to work on rendering tasks while the browser is idle using requestIdleCallback.'
        },
        {
            id: 112,
            level: 'advanced',
            category: 'Architecture',
            question: 'What is the reconciliation process in React?',
            answer: 'Reconciliation is the process by which React updates the DOM to match the component tree. When state or props change, React creates a new virtual DOM tree and compares it with the previous one using a diffing algorithm. The diffing algorithm identifies differences and updates only the changed parts in the real DOM. This process is optimized using keys and assumptions about component structure.'
        },
        {
            id: 113,
            level: 'advanced',
            category: 'Architecture',
            question: 'How does React\'s diffing algorithm work?',
            answer: 'React\'s diffing algorithm uses two key assumptions: 1) Two elements of different types will produce different trees. 2) Elements with stable keys are preserved across renders. The algorithm compares trees element by element. For elements of different types, it destroys the old tree and builds a new one. For same-type elements, it updates attributes and recursively diff children.'
        },
        {
            id: 114,
            level: 'advanced',
            category: 'Architecture',
            question: 'What is Concurrent Mode in React?',
            answer: 'Concurrent Mode is a set of new features in React that help apps stay responsive and gracefully adjust to the user\'s device capabilities and network speed. It allows React to interrupt rendering work to handle higher-priority tasks like user input. Concurrent Mode enables features like Suspense for data fetching, transitions, and server components.'
        },
        {
            id: 115,
            level: 'advanced',
            category: 'Architecture',
            question: 'What is the React Scheduler?',
            answer: 'The React Scheduler is a module that handles scheduling of work in Concurrent Mode. It prioritizes different tasks and decides when to run them. The scheduler uses a priority system where user interactions have higher priority than background updates. It works with the browser\'s scheduling APIs like requestIdleCallback and requestAnimationFrame.'
        },
        {
            id: 116,
            level: 'advanced',
            category: 'Architecture',
            question: 'What are React Server Components?',
            answer: 'React Server Components are a new type of component that renders on the server and sends a special format of data (not HTML) to the client. They allow you to run components on the server without sending JavaScript to the client, reducing bundle size. Server Components can directly access databases and filesystems, and they work alongside Client Components.'
        },
        {
            id: 117,
            level: 'advanced',
            category: 'State Management',
            question: 'How does Redux implement time-travel debugging?',
            answer: 'Redux implements time-travel debugging by keeping a log of all actions and the state changes they cause. Since state is immutable and reducers are pure, you can replay actions to reconstruct the application state at any point. The Redux DevTools extension provides the UI for time-travel debugging, allowing you to jump to any state in the history.'
        },
        {
            id: 118,
            level: 'advanced',
            category: 'State Management',
            question: 'What is the difference between Redux Toolkit and Redux?',
            answer: 'Redux Toolkit is the official recommended way to write Redux logic. It simplifies Redux development by providing utilities like configureStore, createSlice, and createAsyncThunk. It reduces boilerplate, includes Immer for immutable updates, and integrates Redux Thunk by default. Redux Toolkit is now the standard way to use Redux in modern applications.'
        },
        {
            id: 119,
            level: 'advanced',
            category: 'State Management',
            question: 'What is the difference between Redux Thunk and Redux Toolkit\'s createAsyncThunk?',
            answer: 'Redux Thunk is a middleware that allows you to write async action creators. Redux Toolkit\'s createAsyncThunk is a utility that builds on top of Redux Thunk to handle async logic with automatic pending, fulfilled, and rejected action creators. It provides built-in error handling and eliminates boilerplate for common async patterns.'
        },
        {
            id: 120,
            level: 'advanced',
            category: 'State Management',
            question: 'What is the difference between Redux and Recoil?',
            answer: 'Redux is a centralized state management library with a global store, actions, and reducers. Recoil is a state management library developed by Facebook that uses atoms (pieces of state) and selectors (derived data). Recoil provides a more decentralized approach with fine-grained subscriptions, better TypeScript support, and lower boilerplate. It\'s ideal for complex state dependencies.'
        },
        {
            id: 121,
            level: 'advanced',
            category: 'State Management',
            question: 'What is the difference between Recoil and Jotai?',
            answer: 'Recoil and Jotai are both atomic state management libraries. Jotai is inspired by Recoil but is simpler and smaller. Jotai has a more minimalist API with less boilerplate and better performance for some use cases. Both use atoms for state and selectors for derived state, but Jotai is more lightweight and easier to integrate with existing projects.'
        },
        {
            id: 122,
            level: 'advanced',
            category: 'Performance',
            question: 'What are the techniques for optimizing React performance?',
            answer: 'Performance optimization techniques include: 1) Memoization with React.memo, useMemo, and useCallback. 2) Code splitting with React.lazy and Suspense. 3) List virtualization with react-window. 4) Throttling and debouncing. 5) Optimizing re-renders with shouldComponentUpdate. 6) Using the React Profiler to identify bottlenecks. 7) Lazy loading images and components. 8) Using web workers for heavy computations.'
        },
        {
            id: 123,
            level: 'advanced',
            category: 'Performance',
            question: 'What are React transitions and how do they work?',
            answer: 'React transitions, introduced with Concurrent Mode, allow you to mark state updates as non-urgent. The useTransition hook returns a startTransition function and a pending state. Updates wrapped in startTransition can be interrupted by urgent updates like user input. This improves perceived performance by keeping the UI responsive during heavy updates.'
        },
        {
            id: 124,
            level: 'advanced',
            category: 'Performance',
            question: 'What is the useDeferredValue hook?',
            answer: 'useDeferredValue is a React hook that lets you defer updating a part of the UI. It takes a value and returns a deferred version that lags behind the original. This is useful when you want to keep the UI responsive while showing stale content temporarily. It\'s similar to debouncing but integrated with React\'s rendering prioritization.'
        },
        {
            id: 125,
            level: 'advanced',
            category: 'Performance',
            question: 'What is the difference between useTransition and useDeferredValue?',
            answer: 'useTransition is used to mark a state update as non-urgent, allowing React to prioritize other updates. useDeferredValue is used to defer the update of a specific value. useTransition is for controlling updates, while useDeferredValue is for values that depend on expensive rendering. They serve similar purposes but are used in different contexts.'
        },
        {
            id: 126,
            level: 'advanced',
            category: 'Performance',
            question: 'What is the purpose of React\'s startTransition API?',
            answer: 'startTransition is an API that tells React that a particular state update is not urgent and can be interrupted or delayed. It\'s used for marking non-urgent updates like filtering a list, searching, or switching tabs. This allows React to keep the UI responsive during heavy updates by yielding to more urgent tasks.'
        },
        {
            id: 127,
            level: 'advanced',
            category: 'Performance',
            question: 'How does React handle scheduling priorities?',
            answer: 'React uses a priority system to determine which work should be processed first. It categorizes tasks into different priority levels: Immediate (user input), UserBlocking (hover, click), Normal (rendering), Low (background work), and Idle (pre-fetching). The scheduler uses browser APIs like requestIdleCallback to prioritize work and keep the UI responsive.'
        },
        {
            id: 128,
            level: 'advanced',
            category: 'Testing',
            question: 'What are the best practices for testing React components?',
            answer: 'Best practices include: 1) Test behavior, not implementation details. 2) Use React Testing Library for user-centric tests. 3) Write tests that are maintainable and readable. 4) Test edge cases and error states. 5) Mock external dependencies appropriately. 6) Use test coverage tools to identify gaps. 7) Write integration tests for important flows. 8) Keep tests isolated and deterministic.'
        },
        {
            id: 129,
            level: 'advanced',
            category: 'Testing',
            question: 'How do you test React hooks?',
            answer: 'React hooks can be tested using: 1) The renderHook function from @testing-library/react. 2) Testing components that use the hooks. 3) Using act to wrap state updates. 4) Testing custom hooks with different inputs and verifying outputs. 5) Testing hook clean-up behavior by unmounting. 6) Using Jest\'s mock functions to test callbacks and effects.'
        },
        {
            id: 130,
            level: 'advanced',
            category: 'Testing',
            question: 'What is snapshot testing and when should you use it?',
            answer: 'Snapshot testing is a technique where you capture the rendered output of a component and compare it to a previously saved snapshot. It\'s useful for detecting unexpected changes in UI. However, it should be used sparingly because snapshots can be brittle and lead to false positives. Use snapshots for stable, rarely-changing components and avoid them for dynamic or frequently-changing components.'
        },
        {
            id: 131,
            level: 'advanced',
            category: 'SSR',
            question: 'How does Next.js handle routing?',
            answer: 'Next.js uses file-based routing. Each file in the pages or app directory maps to a route. For example, pages/about.js maps to /about. Next.js supports dynamic routes using square brackets (pages/[id].js) and catch-all routes (pages/[...slug].js). It also supports nested routes, API routes, and middleware for advanced routing patterns.'
        },
        {
            id: 132,
            level: 'advanced',
            category: 'SSR',
            question: 'What is Incremental Static Regeneration (ISR) in Next.js?',
            answer: 'Incremental Static Regeneration (ISR) is a Next.js feature that allows you to update static content after build time without rebuilding the entire site. With ISR, you can regenerate static pages at runtime as traffic comes in. This combines the benefits of static generation with the flexibility of server-side rendering. ISR is ideal for content that changes infrequently but needs to be fresh.'
        },
        {
            id: 133,
            level: 'advanced',
            category: 'SSR',
            question: 'What is the difference between getServerSideProps and getStaticProps in Next.js?',
            answer: 'getServerSideProps (SSR) runs on each request, fetching data on the server at request time. getStaticProps (SSG) runs at build time, fetching data once and generating static HTML. getServerSideProps is for dynamic content that changes frequently, while getStaticProps is for content that can be pre-rendered. getStaticProps is faster and more performant.'
        },
        {
            id: 134,
            level: 'advanced',
            category: 'SSR',
            question: 'What is the App Router in Next.js 13+?',
            answer: 'The App Router is a new routing system introduced in Next.js 13 that uses the app directory and React Server Components. It provides improved performance, better code organization, and new features like layouts, server components, streaming, and nested layouts. The App Router is the recommended way to build Next.js applications going forward.'
        },
        {
            id: 135,
            level: 'advanced',
            category: 'SSR',
            question: 'What are Server Actions in Next.js?',
            answer: 'Server Actions are a Next.js feature that allows you to run server-side code directly from client components using the "use server" directive. They enable data mutations without creating API routes, reducing boilerplate and improving security. Server Actions can be used with forms, buttons, and other user interactions to handle server-side logic.'
        },
        {
            id: 136,
            level: 'advanced',
            category: 'Advanced Patterns',
            question: 'What are render props in React?',
            answer: 'Render props is a pattern where a component accepts a function as a prop that returns a React element. The component calls this function with internal state or data, allowing the parent to control what is rendered. This pattern enables code reuse and flexibility. Example: <DataProvider render={(data) => <div>{data}</div>} />'
        },
        {
            id: 137,
            level: 'advanced',
            category: 'Advanced Patterns',
            question: 'What is the compound components pattern?',
            answer: 'The compound components pattern is a design pattern where a parent component manages state and provides it to child components through context or props. It allows flexible and reusable components that work together while maintaining their own internal state. Examples include select/dropdown, tabs, and accordion components.'
        },
        {
            id: 138,
            level: 'advanced',
            category: 'Advanced Patterns',
            question: 'What are the differences between render props and HOCs?',
            answer: 'Render props and HOCs are both patterns for code reuse. Render props use a function prop to render content, while HOCs wrap components to add functionality. Render props are more flexible and avoid naming conflicts, but can lead to nesting. HOCs are more concise but can cause wrapper hell and prop conflicts. Hooks have largely replaced both patterns in modern React.'
        },
        {
            id: 139,
            level: 'advanced',
            category: 'Advanced Patterns',
            question: 'What is the provider pattern in React?',
            answer: 'The provider pattern uses React Context to make data available to all components in a tree. A Provider component wraps the application or part of it and provides a value that consuming components can access via useContext. This pattern is used for themes, authentication, localization, and state management. It\'s the foundation of many React libraries.'
        },
        {
            id: 140,
            level: 'advanced',
            category: 'Advanced Patterns',
            question: 'What is the factory pattern in React?',
            answer: 'The factory pattern in React involves creating functions that return components with specific configurations. This is useful for creating multiple variations of a component with shared logic. Example: const createButton = (variant) => (props) => <button className={`btn-${variant}`} {...props} />. Factory patterns reduce repetition and improve maintainability.'
        },
        {
            id: 141,
            level: 'advanced',
            category: 'Security',
            question: 'How does React protect against XSS attacks?',
            answer: 'React protects against Cross-Site Scripting (XSS) by automatically escaping all content before rendering it to the DOM. React uses a lightweight DOM representation and escapes any values injected into JSX. However, React does not protect against all XSS vectors, especially when using dangerouslySetInnerHTML or evaluating user-generated content. Always sanitize user input and avoid dangerous APIs.'
        },
        {
            id: 142,
            level: 'advanced',
            category: 'Security',
            question: 'What are the security best practices for React applications?',
            answer: 'Security best practices include: 1) Always escape user input and output. 2) Avoid using dangerouslySetInnerHTML; sanitize HTML with libraries like DOMPurify if needed. 3) Use HTTPS for all requests. 4) Implement proper authentication and authorization. 5) Use environment variables for sensitive data. 6) Keep dependencies updated. 7) Implement content security policy (CSP). 8) Validate all user inputs.'
        },
        {
            id: 143,
            level: 'advanced',
            category: 'Security',
            question: 'How do you handle authentication in React?',
            answer: 'Authentication in React typically involves: 1) Storing authentication tokens (JWT) in localStorage, sessionStorage, or cookies. 2) Managing authentication state with Context or Redux. 3) Implementing protected routes that check authentication status. 4) Adding interceptors for API requests to include tokens. 5) Handling token refresh. 6) Properly logging out by clearing tokens and state.'
        },
        {
            id: 144,
            level: 'advanced',
            category: 'Security',
            question: 'What is the difference between JWT and session-based authentication?',
            answer: 'JWT (JSON Web Token) is a stateless authentication method where the server sends a signed token to the client, and the client includes it in requests. Session-based authentication stores session data on the server and uses cookies. JWT is scalable and works well with microservices, while session-based is more secure but requires server-side storage. JWTs are commonly used in React applications.'
        },
        {
            id: 145,
            level: 'advanced',
            category: 'Bundling',
            question: 'How do bundlers work with React?',
            answer: 'Bundlers like Webpack, Vite, and Parcel take your React code and dependencies and combine them into optimized bundles for production. They handle: 1) Transpiling JSX with Babel. 2) Resolving and bundling modules. 3) Code splitting and lazy loading. 4) Tree shaking to remove unused code. 5) Minification and optimization. 6) Asset handling for images, CSS, and fonts.'
        },
        {
            id: 146,
            level: 'advanced',
            category: 'Bundling',
            question: 'What is the difference between Webpack and Vite?',
            answer: 'Webpack is a mature, feature-rich bundler that bundles all modules before serving. Vite is a modern build tool that uses native ES modules for faster development with instant server start and hot module replacement. Vite is generally faster for development, while Webpack offers more configuration options and a larger ecosystem. Vite is becoming the preferred choice for new projects.'
        },
        {
            id: 147,
            level: 'advanced',
            category: 'Bundling',
            question: 'What is tree shaking and how does it work in React?',
            answer: 'Tree shaking is a technique that removes unused code from the final bundle. It works by analyzing static imports and exports and eliminating code that isn\'t imported anywhere. In React, tree shaking is supported by ES modules and enabled by bundlers like Webpack and Vite. It reduces bundle size by eliminating dead code, including unused components and functions.'
        },
        {
            id: 148,
            level: 'advanced',
            category: 'Bundling',
            question: 'What are the benefits of code splitting in React?',
            answer: 'Code splitting benefits include: 1) Faster initial load times. 2) Reduced bundle size. 3) Better performance by loading only what\'s needed. 4) Improved user experience with faster interactions. 5) Easier maintenance of large applications. 6) Better caching strategies. 7) Enables lazy loading and dynamic imports for route-based or feature-based splitting.'
        },
        {
            id: 149,
            level: 'advanced',
            category: 'Accessibility',
            question: 'How do you ensure accessibility in React applications?',
            answer: 'Accessibility (a11y) in React involves: 1) Using semantic HTML elements. 2) Adding proper ARIA attributes. 3) Ensuring keyboard navigation and focus management. 4) Providing sufficient color contrast. 5) Using alt text for images. 6) Implementing proper form labels. 7) Testing with screen readers and accessibility tools. 8) Using React accessibility libraries like react-aria or reach-ui.'
        },
        {
            id: 150,
            level: 'advanced',
            category: 'Accessibility',
            question: 'What are ARIA attributes and how are they used in React?',
            answer: 'ARIA (Accessible Rich Internet Applications) attributes are used to make web content more accessible to people with disabilities. In React, you add ARIA attributes as props to elements (aria-label, aria-describedby, role, etc.). ARIA attributes provide additional information to assistive technologies when semantic HTML isn\'t sufficient. Use them to improve accessibility when building complex UI components.'
        },
        {
            id: 151,
            level: 'advanced',
            category: 'Accessibility',
            question: 'What is focus management in React and why is it important?',
            answer: 'Focus management is the practice of programmatically managing which element has keyboard focus. In React, you can manage focus using refs, focus(), and tabIndex. Proper focus management is crucial for: 1) Keyboard navigation users. 2) Screen reader users. 3) Modal dialogs and overlays. 4) Single-page applications where focus can be lost during navigation. 5) Improving overall user experience.'
        },
        {
            id: 152,
            level: 'advanced',
            category: 'TypeScript',
            question: 'How do you use TypeScript with React?',
            answer: 'Using TypeScript with React involves: 1) Adding .tsx file extension for components. 2) Typing props and state with interfaces or types. 3) Using React.FC or React.FunctionComponent type. 4) Typing hooks like useState, useRef, and useReducer. 5) Using generics for generic components. 6) Typing event handlers and form events. 7) Defining context types. 8) Enabling strict mode for better type safety.'
        },
        {
            id: 153,
            level: 'advanced',
            category: 'TypeScript',
            question: 'What are the common TypeScript types used in React?',
            answer: 'Common TypeScript types in React include: React.FC (component function), React.ComponentProps (props of a component), React.ReactNode (renderable content), React.ReactElement (element), React.CSSProperties (inline styles), React.ChangeEvent (input change events), React.FormEvent (form submit events), React.MouseEvent (mouse events), React.RefObject (refs), and React.Dispatch (useState dispatch).'
        },
        {
            id: 154,
            level: 'advanced',
            category: 'TypeScript',
            question: 'What is the difference between type and interface in TypeScript with React?',
            answer: 'In TypeScript, type and interface are both used for defining shapes of objects. interface is extendable and can be merged, while type is not. For React components, interfaces are often preferred for props and state as they can be extended and provide better error messages. However, type is more flexible and can define unions, primitives, and complex types. Both are commonly used in React development.'
        },
        {
            id: 155,
            level: 'advanced',
            category: 'TypeScript',
            question: 'How do you type React hooks in TypeScript?',
            answer: 'Typing React hooks in TypeScript: useState — const [state, setState] = useState<Type>(initial); useEffect — use no explicit type; useContext — const value = useContext<Type>(Context); useReducer — const [state, dispatch] = useReducer<ReducerType>(reducer, init); useRef — const ref = useRef<ElementType>(null); useMemo — const value = useMemo<ReturnType>(() => {}, deps); useCallback — const callback = useCallback<CallbackType>(() => {}, deps).'
        },
        {
            id: 156,
            level: 'advanced',
            category: 'Micro Frontends',
            question: 'What are micro frontends and how are they implemented with React?',
            answer: 'Micro frontends are an architectural pattern where a web application is composed of multiple independently deployable frontend applications. In React, micro frontends can be implemented using: 1) Module Federation from Webpack 5. 2) Single SPA framework. 3) Iframe-based integration. 4) Custom integration with JavaScript bundles. 5) Server-side composition. This pattern enables independent development and deployment of different parts of a large application.'
        },
        {
            id: 157,
            level: 'advanced',
            category: 'Micro Frontends',
            question: 'What is Module Federation in React?',
            answer: 'Module Federation is a Webpack 5 feature that allows sharing code and dependencies between independently built applications. In React, it enables micro frontend architectures where applications can share components, state, and utilities at runtime. It allows teams to build and deploy independent features that integrate seamlessly into a single application.'
        },
        {
            id: 158,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is React Native and how is it related to React?',
            answer: 'React Native is a framework for building native mobile applications using React. It uses the same component model as React but renders to native UI components instead of DOM elements. React Native shares the React core library and allows web developers to build mobile apps using React concepts. It\'s maintained by Meta and widely used for cross-platform mobile development.'
        },
        {
            id: 159,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is the difference between React Native and React?',
            answer: 'React is for web development, rendering to DOM elements. React Native is for mobile development, rendering to native UI components on iOS and Android. React uses CSS for styling, React Native uses a CSS-like styling system. React runs in a browser, React Native runs in a JavaScript engine on mobile devices. Both share React core concepts and component model.'
        },
        {
            id: 160,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is React Native Web?',
            answer: 'React Native Web is a library that allows you to run React Native components on the web. It maps React Native components to web equivalents (View to div, Text to span, etc.) and provides a unified API for building cross-platform applications. It allows you to share code between web and mobile apps, reducing development effort and maintaining consistency.'
        },
        {
            id: 161,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is the future of React?',
            answer: 'The future of React includes: 1) React Server Components for improved performance and reduced bundle sizes. 2) Next.js and the App Router for server-side rendering and static generation. 3) Concurrent Mode for better UI responsiveness. 4) Improved tooling and developer experience. 5) Enhanced TypeScript support. 6) More efficient rendering with the React compiler. 7) React 19 bringing new features like actions, useOptimistic, and useFormStatus.'
        },
        {
            id: 162,
            level: 'advanced',
            category: 'Advanced',
            question: 'What are the differences between React 17 and React 18?',
            answer: 'React 18 introduced: 1) Concurrent Mode features. 2) Automatic batching. 3) New hooks like useTransition and useDeferredValue. 4) The createRoot API replacing ReactDOM.render. 5) Improved Suspense for data fetching. 6) Server-side streaming. 7) React Server Components support. React 17 was mostly about laying groundwork for the new features in React 18 with minimal breaking changes.'
        },
        {
            id: 163,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is the React Compiler (formerly React Forget)?',
            answer: 'The React Compiler is an experimental tool that automatically memoizes components and their dependencies to optimize performance. It analyzes React code and adds memoization automatically, reducing the need for manual useMemo and useCallback. The compiler aims to make React faster by default and reduce the cognitive load of manual optimization.'
        },
        {
            id: 164,
            level: 'advanced',
            category: 'Advanced',
            question: 'What are the key features of React 19?',
            answer: 'React 19 introduces: 1) Actions for handling pending states and optimistic updates. 2) The useOptimistic hook for optimistic UI updates. 3) The useFormStatus hook for form submission states. 4) Server Components and Server Actions moving to stable. 5) The use ActionState hook. 6) Async transitions with useTransition. 7) React Compiler for automatic memoization. 8) Improved rendering performance and debugging.'
        },
        // Adding a few more to reach 170+ 
        {
            id: 165,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between a function component and a class component in terms of lifecycle?',
            answer: 'Function components use hooks for lifecycle management (useEffect, useLayoutEffect, etc.). Class components use lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount). Function components with hooks are now the preferred way to write components as they are simpler and more reusable.'
        },
        {
            id: 166,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is the purpose of the React DevTools Profiler?',
            answer: 'The React DevTools Profiler records how often components render and how long each render takes. It helps identify performance bottlenecks by showing which components are rendering too frequently or taking too long to render. You can use it to find components that need optimization, such as those that should be memoized or have expensive computations.'
        },
        {
            id: 167,
            level: 'intermediate',
            category: 'Routing',
            question: 'What are the differences between useHistory and useNavigate?',
            answer: 'useHistory is the older React Router hook for v5, providing a history object with methods like push, replace, goBack, and goForward. useNavigate is the newer hook for React Router v6+, returning a function that accepts a path and options. useNavigate is simpler and more intuitive for programmatic navigation.'
        },
        {
            id: 168,
            level: 'intermediate',
            category: 'Testing',
            question: 'What is the difference between unit testing and integration testing in React?',
            answer: 'Unit testing in React focuses on testing individual components or functions in isolation, often using shallow rendering or testing specific functions. Integration testing tests how multiple components work together, simulating user interactions and data flow. Integration tests are more realistic and catch issues that unit tests might miss. React Testing Library encourages integration testing.'
        },
        {
            id: 169,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is the purpose of React\'s getDerivedStateFromProps?',
            answer: 'getDerivedStateFromProps is a static lifecycle method in class components that runs before render. It allows a component to update its state based on changes in props. It receives props and state as arguments and returns an object to update state or null for no update. It was introduced as a safer alternative to componentWillReceiveProps.'
        },
        {
            id: 170,
            level: 'advanced',
            category: 'Advanced',
            question: 'How does React handle error boundaries with async code?',
            answer: 'Error boundaries in React only catch errors that occur during rendering, in lifecycle methods, and in constructors. They do not catch errors in event handlers, asynchronous code (setTimeout, requestAnimationFrame), or server-side rendering. For async code, you need to use try-catch blocks or handle errors manually with state management to display error UI.'
        },
        {
            id: 171,
            level: 'advanced',
            category: 'Architecture',
            question: 'What is the difference between React\'s Fiber and the old stack reconciler?',
            answer: 'The stack reconciler was React\'s original reconciliation algorithm that worked recursively and could not be interrupted. React Fiber is the new reconciliation algorithm that uses a linked list of fibers, allowing incremental and interruptible rendering. Fiber supports prioritization, cancellation, and concurrent mode, enabling better performance and responsiveness.'
        },
        {
            id: 172,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is the relationship between React and React DOM?',
            answer: 'React is the core library that provides component definition, hooks, and the virtual DOM abstraction. React DOM is the renderer that handles DOM-specific rendering, event handling, and lifecycle management for browser environments. React DOM implements the React reconciler and interacts with the actual DOM. This separation allows React to support other renderers like React Native.'
        },
        {
            id: 173,
            level: 'intermediate',
            category: 'State Management',
            question: 'What are the differences between Zustand and Redux Toolkit?',
            answer: 'Zustand is a minimalistic state management library with a simple store API and no provider required. Redux Toolkit is a more comprehensive solution with a stricter architecture, middleware support, and DevTools integration. Zustand has less boilerplate and is easier to learn, while Redux Toolkit offers more features, better debugging, and is more suitable for large applications.'
        },
        {
            id: 174,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useId hook and what is it used for?',
            answer: 'useId is a React hook that generates unique IDs that are stable across server and client rendering. It\'s useful for generating IDs for accessibility attributes like aria-describedby and for associating labels with inputs. useId prevents ID collisions and hydration mismatches, making it safe to use in SSR applications.'
        },
        {
            id: 175,
            level: 'intermediate',
            category: 'Hooks',
            question: 'What is the useSyncExternalStore hook?',
            answer: 'useSyncExternalStore is a React hook that subscribes to an external store and synchronizes its state with React\'s rendering. It\'s designed for integrating with state management libraries that are not React-aware. It ensures that external store updates trigger re-renders and that the store state is always in sync with React\'s rendering.'
        },
        {
            id: 176,
            level: 'advanced',
            category: 'Advanced',
            question: 'What are the limitations of React hooks?',
            answer: 'React hooks have limitations: 1) They must be called at the top level, not inside loops or conditionals. 2) They can only be used in functional components or custom hooks. 3) They can cause performance issues if not used correctly (e.g., recreating functions with useCallback). 4) They can be complex to test. 5) They don\'t replace all use cases of class components (e.g., getSnapshotBeforeUpdate).'
        },
        {
            id: 177,
            level: 'beginner',
            category: 'Basics',
            question: 'What is the difference between React and Angular?',
            answer: 'React is a library for building UI components, while Angular is a full-fledged MVC framework. React uses a virtual DOM and unidirectional data flow, while Angular uses a real DOM and two-way data binding. React is more flexible and can be integrated with other libraries, while Angular provides everything out of the box. React uses JSX, Angular uses templates with TypeScript.'
        },
        {
            id: 178,
            level: 'intermediate',
            category: 'Performance',
            question: 'What is the purpose of React\'s useOptimistic hook?',
            answer: 'useOptimistic is a hook introduced in React 19 for optimistic UI updates. It allows you to speculatively update the UI while an asynchronous operation is pending. When the operation completes, the UI either confirms the optimistic update or rolls it back if there\'s an error. This improves perceived performance by making the UI feel more responsive.'
        },
        {
            id: 179,
            level: 'advanced',
            category: 'Advanced',
            question: 'How does React handle concurrent rendering?',
            answer: 'Concurrent rendering in React allows multiple versions of the UI to be rendered simultaneously. It uses a priority system to schedule rendering work, where urgent updates (user input) are prioritized over less urgent updates. React can pause, resume, or abort rendering work to keep the UI responsive. Concurrent rendering is enabled by the Fiber architecture and is the foundation of Concurrent Mode features.'
        },
        {
            id: 180,
            level: 'advanced',
            category: 'Advanced',
            question: 'What is React\'s philosophy regarding state management?',
            answer: 'React\'s philosophy is to keep the UI in sync with state through a unidirectional data flow. State should be managed at the highest appropriate level and passed down via props. For global state, React provides Context and encourages using it sparingly. React\'s philosophy is to keep things simple and composable, with hooks enabling clean state management patterns. It doesn\'t enforce a single solution but provides the tools for developers to build their own.'
        }
    ], []);

    // ─── FILTER & SEARCH LOGIC ───
    const filteredQuestions = useMemo(() => {
        let result = questions;
        if (activeTab !== 'all') {
            result = result.filter(q => q.level === activeTab);
        }
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase().trim();
            result = result.filter(q =>
                q.question.toLowerCase().includes(term) ||
                q.answer.toLowerCase().includes(term) ||
                q.category.toLowerCase().includes(term)
            );
        }
        return result;
    }, [questions, activeTab, searchTerm]);

    // ─── HANDLERS ───
    const handleToggle = (id: number) => {
        setExpandedId(prev => (prev === id ? null : id));
    };

    const handleCopy = (text: string, id: number) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopySuccess(`Copied #${id}`);
            setTimeout(() => setCopySuccess(null), 2000);
        }).catch(() => {
            // fallback
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            setCopySuccess(`Copied #${id}`);
            setTimeout(() => setCopySuccess(null), 2000);
        });
    };

    // Keyboard shortcut: focus search with Ctrl+K or Cmd+K
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
            if (e.key === 'Escape') {
                searchInputRef.current?.blur();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // ─── LEVEL COUNTS ───
    const counts = useMemo(() => ({
        all: questions.length,
        beginner: questions.filter(q => q.level === 'beginner').length,
        intermediate: questions.filter(q => q.level === 'intermediate').length,
        advanced: questions.filter(q => q.level === 'advanced').length,
    }), [questions]);

    // ─── TAB BUTTONS ───
    const tabs: { key: typeof activeTab; label: string; count: number }[] = [
        { key: 'all', label: 'All', count: counts.all },
        { key: 'beginner', label: 'Beginner', count: counts.beginner },
        { key: 'intermediate', label: 'Intermediate', count: counts.intermediate },
        { key: 'advanced', label: 'Advanced', count: counts.advanced },
    ];

    // ─── LEVEL BADGE STYLES ───
    const levelBadge = (level: string) => {
        switch (level) {
            case 'beginner':
                return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300';
            case 'intermediate':
                return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
            case 'advanced':
                return 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300';
            default:
                return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 font-sans antialiased transition-colors duration-300">
            {/* ─── HEADER ─── */}
            <header className="relative overflow-hidden border-b border-slate-200/60 dark:border-slate-800/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-indigo-600/5 to-violet-600/5 dark:from-blue-400/5 dark:via-indigo-400/5 dark:to-violet-400/5" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-blue-400 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
                                    React Interview Prep
                                </span>
                            </h1>
                            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-400">
                                {counts.all} questions · Beginner → Advanced
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                            <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px] font-semibold">Ctrl</kbd>
                            <span className="text-slate-400 dark:text-slate-500">+</span>
                            <kbd className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-[10px] font-semibold">K</kbd>
                            <span className="hidden sm:inline ml-1 text-slate-400 dark:text-slate-500">to search</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* ─── MAIN ─── */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
                {/* ── TOOLBAR ── */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    {/* Tabs */}
                    <div className="flex flex-wrap gap-1.5 bg-slate-100/70 dark:bg-slate-800/50 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60 w-full sm:w-auto">
                        {tabs.map(({ key, label, count }) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`
                                    px-3.5 py-1.5 text-sm font-medium rounded-lg transition-all duration-200
                                    flex items-center gap-2 whitespace-nowrap
                                    ${activeTab === key
                                        ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white ring-1 ring-slate-200/80 dark:ring-slate-600/80'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                                    }
                                `}
                            >
                                {label}
                                <span className={`
                                    text-[10px] font-mono px-1.5 py-0.5 rounded-md
                                    ${activeTab === key
                                        ? 'bg-slate-100 dark:bg-slate-600 text-slate-600 dark:text-slate-300'
                                        : 'bg-slate-200/70 dark:bg-slate-700/70 text-slate-500 dark:text-slate-400'
                                    }
                                `}>
                                    {count}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full sm:w-64 md:w-80">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg className="h-4 w-4 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search questions…"
                            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-400/40 focus:border-transparent placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-shadow"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300"
                            >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>

                {/* ── RESULTS COUNT ── */}
                <div className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                    {filteredQuestions.length === 0 ? (
                        <span className="text-slate-400 dark:text-slate-500">No questions match your search.</span>
                    ) : (
                        <span>Showing <strong className="text-slate-700 dark:text-slate-300">{filteredQuestions.length}</strong> question{filteredQuestions.length !== 1 ? 's' : ''}</span>
                    )}
                </div>

                {/* ── QUESTION LIST ── */}
                <div className="space-y-3">
                    {filteredQuestions.map((q) => {
                        const isExpanded = expandedId === q.id;
                        return (
                            <div
                                key={q.id}
                                className={`
                                    group rounded-2xl border transition-all duration-300
                                    ${isExpanded
                                        ? 'border-blue-200/80 dark:border-blue-800/60 bg-white dark:bg-slate-900/80 shadow-lg shadow-blue-500/5 dark:shadow-blue-500/10'
                                        : 'border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700/80 hover:shadow-md'
                                    }
                                    backdrop-blur-sm
                                `}
                            >
                                <button
                                    onClick={() => handleToggle(q.id)}
                                    className="w-full text-left px-4 sm:px-5 py-3.5 flex items-start gap-3 sm:gap-4"
                                >
                                    {/* Number */}
                                    <span className="text-xs font-mono font-semibold text-slate-400 dark:text-slate-500 min-w-[2rem] pt-0.5 select-none">
                                        #{q.id}
                                    </span>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                            <span className="text-sm font-medium text-slate-900 dark:text-white break-words">
                                                {q.question}
                                            </span>
                                            <span className={`
                                                text-[10px] font-medium px-2 py-0.5 rounded-full uppercase tracking-wide whitespace-nowrap
                                                ${levelBadge(q.level)}
                                            `}>
                                                {q.level}
                                            </span>
                                            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 whitespace-nowrap">
                                                {q.category}
                                            </span>
                                        </div>
                                        {isExpanded && (
                                            <div className="mt-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed prose prose-slate dark:prose-invert max-w-none">
                                                {q.answer}
                                                <div className="mt-3 flex items-center gap-2">
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); handleCopy(q.answer, q.id); }}
                                                        className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium flex items-center gap-1.5 transition-colors"
                                                    >
                                                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                        </svg>
                                                        {copySuccess?.includes(`#${q.id}`) ? 'Copied!' : 'Copy answer'}
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Expand indicator */}
                                    <div className="flex-shrink-0 pt-0.5">
                                        <svg
                                            className={`
                                                h-5 w-5 text-slate-400 dark:text-slate-500 transition-transform duration-300
                                                ${isExpanded ? 'rotate-180' : ''}
                                            `}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* ── FOOTER ── */}
                <div className="mt-10 text-center text-xs text-slate-400 dark:text-slate-500 border-t border-slate-200/50 dark:border-slate-800/50 pt-6">
                    <p>
                        {counts.all} React interview questions ·
                        {activeTab !== 'all' && ` ${filteredQuestions.length} shown in ${activeTab}`}
                        {searchTerm && ` · filtered by “${searchTerm}”`}
                    </p>
                    <p className="mt-1 text-slate-300 dark:text-slate-600">
                        Click a question to expand · {copySuccess && <span className="text-emerald-600 dark:text-emerald-400">{copySuccess}</span>}
                    </p>
                </div>
            </main>
        </div>
    );
};

export default ReactInterviewQuestions;