const path = require('etc/path.mjs');

console.log( __dirname);
console.log( __filename);

console.log('Separator', path.sep);
const projectDir = path.join(__dirname, '..')
console.log(projectDir);
const groupDir = path.resolve(__dirname, '..')
console.log(groupDir);

const configFile = path.join(projectDir, '/package.json');
console.log(configFile);
const configFile1 = path.resolve(projectDir, '/package.json');
console.log(configFile1);

console.log('Path parsing', path.parse(configFile))
console.log('Path parsing', path.basename(configFile))

console.log('Check absolute path', path.isAbsolute(configFile));
console.log('Check absolute path', path.isAbsolute('..package.json'));

console.log('=======URL=======');
const any_url =  'https://www.tel-ran.com/state-subsidized';
const url = new URL(any_url);
console.log(url);
