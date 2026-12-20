import React from "react";
import { createRoot } from "react-dom/client";

const firstObject = {
    name: "Haris",
    id: 101
};

/* This is how we use "props" with Object Destructuring */
function FriendlyGreeting({ name }) {
    return (
        <p
         style={{
            fontSize: '1.25rem',
            textAlign: 'center',
            color: 'sienna',
         }}
        >
            Greetings, {name}!
        </p>
    );
}

/* This is the most basic way of "props" */
function FriendlyGreeting2(props) {
    return(
        <p
         style={{
            fontSize: '1.25rem',
            textAlign: 'center',
            color: 'sienna',
         }}
        >
            Greetings, {props.name} !
        </p>
    );
}

/* We can specify default value for prop if it is not provided to us */
function FriendlyGreeting3({ name = "Guest", id }) {
    return(
        <p
         style={{
            fontSize: '1.25rem',
            textAlign: 'center',
            color: 'sienna',
         }}
        >
            Greetings, {name}.
            Your ID is: {id}.
        </p>
    )
}




const container = document.getElementById('root');
const root = createRoot(container);
root.render(
 // <FriendlyGreeting name="Haris" />
 // <FriendlyGreeting2 {...firstObject} />
 <FriendlyGreeting3 {...firstObject} />
);