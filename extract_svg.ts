import React from 'react';
import { renderToString } from 'react-dom/server';
import ModelModule from 'react-body-highlighter';
import fs from 'fs';

const Model = ModelModule.default || ModelModule;

const anterior = renderToString(React.createElement(Model, { type: 'anterior', bodyColor: '#000000' }));
const posterior = renderToString(React.createElement(Model, { type: 'posterior', bodyColor: '#000000' }));

fs.writeFileSync('anterior.html', anterior);
fs.writeFileSync('posterior.html', posterior);
console.log('SVGs extracted!');
