const fs = require('fs');
let content = fs.readFileSync('c:/Users/DELL/Desktop/MILLIMAX_OFFICIEL_V3/script.js', 'utf8');

content = content.replace(/ÃƒÆ’.*?©/g, 'é');
content = content.replace(/ÃƒÆ’.*?è/g, 'è');
content = content.replace(/ÃƒÆ’.*?©es/g, 'ées');
content = content.replace(/ÃƒÆ’\S+/g, ''); // strip any remaining mojibake tokens that start with ÃƒÆ’

fs.writeFileSync('c:/Users/DELL/Desktop/MILLIMAX_OFFICIEL_V3/script.js', content);
console.log('Done!');
