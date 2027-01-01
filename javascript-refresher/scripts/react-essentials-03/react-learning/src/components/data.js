export const CORE_CONCEPT = [
    {
        id: 101,
        name: 'core java',
        publisher: 'Manoj publishing',
        address: 'kanpur up'
    },
    {
        id: 102,
        name: 'advance java',
        publisher: 'Ram publishing',
        address: 'lucknow up'
    },
    {
        id: 103,
        name: 'core java',
        publisher: 'Shree publishing',
        address: 'delhi'
    }
];

// export const TAB_CONTENT = {
//     Components: 'Components are the building blocks of a React app. Each one is a function that returns JSX.',
//     JSX: 'JSX lets you write HTML-like code inside JavaScript.',
//     Props: 'Props let you pass data from a parent component to a child component.',
//     State: 'State is data that React remembers. When it changes, React updates the page.'
// };

export const TAB_CONTENT = {
    Components: {
        title: 'Components',
        description: 'Components are the building blocks of a React app.',
        code: `function Welcome() {
  return <h1>Hello, World!</h1>;
}`
    },
    JSX: {
        title: 'JSX',
        description: 'JSX is a syntax extension to JavaScript. It is similar to a template language',
        code: `<div>
  <h1>Welcome {userName}</h1>
  <p>Time to learn React!</p>
</div>`
    },
    Props: {
        title: 'Props',
        description: 'Props let a parent component pass data to a child component.',
        code: `function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}`
    },
    State: {
        title: 'State',
        description: 'State is data that React remembers. When it changes, React updates the page.',
        code: `const [count, setCount] = useState(0);`
    }
};
