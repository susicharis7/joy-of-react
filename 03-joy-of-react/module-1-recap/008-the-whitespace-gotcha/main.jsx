import React from "react";
import { createRoot } from 'react-dom/client';

const daysUntilSantaReturns = 123;

const element = (
    <div>
        <strong>Days until Santa returns:</strong> 
        {' '} 
        {daysUntilSantaReturns}
    </div>
);

const plainElement = React.createElement(
    'div',
    null,
    React.createElement(
        'strong',
        null,
        "Days until Santa returns:"
    ),
    ' ',
    daysUntilSantaReturns
);


const container = document.getElementById('root');
const root = createRoot(container);
root.render(element);