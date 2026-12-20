import React from "react";
import { createRoot } from 'react-dom/client';

const element = (
    <div>
        <label htmlFor="name">
            Name:
        </label>

        <input id="name" className="fun-input" />
    </div>
)

const container = document.getElementById('root');
const root = createRoot(container);
root.render(element); 