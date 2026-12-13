import React from 'react';
import { createRoot } from 'react-dom/client';

// Old way
const element = React.createElement(
    'p',
    { id: 'p1' },
    'Hello World!'
);

// Old way (this is why we need JSX)
const secondElement = React.createElement(
    'nav',
    { id: 'main-nav' },
    React.createElement(
        'ul',
        null,
        React.createElement(
            'li',
            null,
            React.createElement(
                'a',
                { href: '/' },
                "Home"
            )
        ),
        React.createElement(
            'li',
            null,
            React.createElement(
                'a',
                { href: '/archives' },
                "Archives"
            )
        )
    )
);

// New way (JSX returns React Element)
const newElement = (
    <p id='p1n'>
        Hello World!
    </p>
);

// New way (JSX is better/easier to read)
const newSecondElement = (
    <nav id='main-nav'>
        <ul>
            <li>
                <a href='/'>Home</a>
            </li>

            <li>
                <a href='/archives'>Archives</a>
            </li>
        </ul>
    </nav>
)

const container = document.getElementById('root');
const root = createRoot(container);
root.render(newElement);
