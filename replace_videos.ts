import fs from 'fs';

const replacements: Record<string, string> = {
  'O-mX_qT_gE0': 'eozdVDA78K0',
  'QAQ64B6xJQg': '6Z15_WdXmVw',
  '1KjA1cT20tY': '6Z15_WdXmVw',
  'xP-ZRO4gE1w': '-t7fuZ0KhDA',
  'Jvj2wV0vCG4': 'zC3nLlEvin4',
  'AsAQcLSBwWw': 'ykJmrZ5v0Oo',
  'FWZ1wE_P_H8': 'nRgxYX2Ve9w',
  'IRhA2hI1_E0': 'nRgxYX2Ve9w',
  'Fkjk_DTzzxU': 'op9kVnSso6Q',
  't-d-YvX65W0': 'nRgxYX2Ve9w',
  '1sXbB_L4-00': 'nRgxYX2Ve9w',
  'yRj1S1_X1-0': 'Pr1ieGZ5atk',
  '3XwH8-D5B_A': 'nRgxYX2Ve9w',
  'XywixhOKLS8': '9FGilxCbdz8',
  'rqiT3RAZVsU': 'pSHjTRCQxIw',
  '2vJqgG-1A90': 'Pr1ieGZ5atk',
  '7UVpjwHLpVU': 'Pr1ieGZ5atk',
  'pjlOBbCsXjI': 'wkD8rjkodUI',
  'NXr4eVqSpIg': 'pSHjTRCQxIw',
  '9bE-8E-2-qQ': 'wkD8rjkodUI',
  'Z-x-t1v9_Yw': 'pSHjTRCQxIw',
  '8p-0X2-U5-4': 'wkD8rjkodUI',
  'b-e_2mE_o2A': 'wkD8rjkodUI',
  'IZxyjW7OSvc': 'gcNh17Ckjgg',
  'MeIiIdhgPgl': 'uYumuL_G_V0',
  'KTEqnN_X_u8': 'JbyjNymZOt0',
  'M_JqXN2-1c4': 'cJRVVxmytaM',
  'eGo4IYPNBGc': 'CAwf7n6Luuc',
  'v2l8iaXhQkY': 'JCXUYuzwNrM',
  '0GZCGNAGK7Q': 'rep-qVOkqgk',
  '0326dy_-EXw': '2z8JmcrW-As',
  '8bbE64Nuuzc': 'SEdqd1n0cvg'
};

let content = fs.readFileSync('src/data/exercises.ts', 'utf8');

for (const [broken, working] of Object.entries(replacements)) {
  content = content.replace(new RegExp(`videoId: '${broken}'`, 'g'), `videoId: '${working}'`);
}

fs.writeFileSync('src/data/exercises.ts', content);
console.log('Replacements complete.');
