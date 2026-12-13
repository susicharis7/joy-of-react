import React from 'react';
import { createRoot } from 'react-dom/client';

const shoppingList = ['apple' , 'banana', 'carrot'];

const element = (
    <div>
        Items left to purchase: {shoppingList.length}
    </div>
)

const pureElement = React.createElement(
    'div',
    null,
    "Items left to purchase: ", shoppingList.length
)


const container = document.getElementById('root');
const root = createRoot(container);
root.render(pureElement);