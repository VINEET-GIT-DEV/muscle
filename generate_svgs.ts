import React from 'react';
import ReactDOMServer from 'react-dom/server';
import ModelImport from 'react-body-highlighter';
const Model = ModelImport.default || ModelImport;
import fs from 'fs';
import * as cheerio from 'cheerio';

const muscles = [
  'chest', 'front-deltoids', 'biceps', 'forearm', 'abs', 'obliques', 'quadriceps', 'calves',
  'trapezius', 'upper-back', 'lower-back', 'back-deltoids', 'triceps', 'gluteal', 'hamstring'
];

function getPaths(type) {
  const html = ReactDOMServer.renderToString(React.createElement(Model, { data: [], type }));
  const $ = cheerio.load(html);
  return $('polygon, path').map((i, el) => $(el).attr('points') || $(el).attr('d')).get();
}

const anteriorPaths = getPaths('anterior');
const posteriorPaths = getPaths('posterior');

const anteriorMapping = {};
const posteriorMapping = {};

muscles.forEach(muscle => {
  const htmlAnt = ReactDOMServer.renderToString(React.createElement(Model, { data: [{ name: muscle, muscles: [muscle] }], type: 'anterior' }));
  const $ant = cheerio.load(htmlAnt);
  $ant('polygon, path').each((i, el) => {
    if ($ant(el).attr('style').includes('#81b1d9')) {
      anteriorMapping[$ant(el).attr('points') || $ant(el).attr('d')] = muscle;
    }
  });

  const htmlPost = ReactDOMServer.renderToString(React.createElement(Model, { data: [{ name: muscle, muscles: [muscle] }], type: 'posterior' }));
  const $post = cheerio.load(htmlPost);
  $post('polygon, path').each((i, el) => {
    if ($post(el).attr('style').includes('#81b1d9')) {
      posteriorMapping[$post(el).attr('points') || $post(el).attr('d')] = muscle;
    }
  });
});

// Now generate the final SVGs with data-muscle attributes
function generateFinalSvg(type, paths, mapping) {
  let svg = ReactDOMServer.renderToString(React.createElement(Model, { data: [], type, style: { width: '100%', padding: '2rem' } }));
  const $ = cheerio.load(svg);
  $('polygon, path').each((i, el) => {
    const key = $(el).attr('points') || $(el).attr('d');
    const muscle = mapping[key];
    if (muscle) {
      $(el).attr('data-muscle', muscle);
      $(el).attr('class', 'muscle-path');
    }
    // Remove inline fill so CSS can control it
    let style = $(el).attr('style') || '';
    style = style.replace(/fill:\s*#[0-9a-fA-F]+;?/, '');
    $(el).attr('style', style);
  });
  return $.html('.rbh-wrapper');
}

const finalAnterior = generateFinalSvg('anterior', anteriorPaths, anteriorMapping);
const finalPosterior = generateFinalSvg('posterior', posteriorPaths, posteriorMapping);

fs.writeFileSync('anterior_mapped.html', finalAnterior);
fs.writeFileSync('posterior_mapped.html', finalPosterior);
console.log('Mapped SVGs generated');
