import React from 'react';
import { createRoot } from 'react-dom/client';
import { LongtonAnt } from './components/LongtonAnt';
import './index.css';

type Query = {
  [key: string] : string;
};

const queries = window.location.search.slice(1).split('&').reduce((o, kv) => {
  const [key, val] = kv.split('=');
  o[key] = val;
  return o;
}, {} as Query);

const width = parseInt(queries['width'] ?? '100');
const height = parseInt(queries['height'] ?? '100');

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LongtonAnt width={width} height={height} />
  </React.StrictMode>
);

