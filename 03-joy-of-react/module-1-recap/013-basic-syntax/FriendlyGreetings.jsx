import React from 'react';
import { createRoot } from 'react-dom/client';

function FriendlyGreeting() {
 return (
  <p
   style={{
    fontSize: '1.25rem',
    textAlign: 'center',
    color: 'sienna',
   }}
  >
    Greetings, weary traveller!
  </p>
 );
}

// JS Supports 2 types of function definition, the second one is Arrow Function
const FriendlyGreetingSecond = () => {
 return (
  <p
   style={{
    fontSize: '1.25rem',
    textAlign: 'center',
    color: 'sienna',
   }}
  >
    Greetings, weary traveller!
  </p>
 );
}

const container = document.querySelector('#root');
const root = createRoot(container);
root.render(<FriendlyGreeting />);