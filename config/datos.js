import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data');

function loadJSON(filename) {
  try {
    const filePath = path.join(dataDir, filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    console.error(`Error loading ${filename}:`, error.message);
    return [];
  }
}

function saveJSON(filename, data) {
  try {
    fs.writeFileSync(path.join(dataDir, filename), JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error saving ${filename}:`, error.message);
    return false;
  }
}

export const datos = {
  enemigos: loadJSON('enemigos.json'),
  items: loadJSON('items.json'),
  efectosdeestado: loadJSON('efectosdeestado.json')
};

export { loadJSON, saveJSON };