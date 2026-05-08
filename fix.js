const fs = require('fs');
const path = require('path');

const markers = [
    '\u00c3',
    '\u00c2',
    '\u00e2\u20ac',
    '\u00e2\u20a6',
    '\u00e2\u201e',
    '\u00c5',
    '\u00c6',
    '\ufffd'
];

function wildcardToRegex(pattern) {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`^${escaped.replace(/\*/g, '.*').replace(/\?/g, '.')}$`, 'i');
}

function expandTarget(target) {
    if (!/[*?]/.test(target)) return [target];

    const normalized = path.normalize(target);
    const directory = path.dirname(normalized);
    const basename = path.basename(normalized);
    const baseDir = directory === '.' ? process.cwd() : path.resolve(directory);

    if (!fs.existsSync(baseDir)) return [];

    const matcher = wildcardToRegex(basename);
    return fs.readdirSync(baseDir)
        .filter((entry) => matcher.test(entry))
        .map((entry) => path.join(baseDir, entry));
}

const targets = process.argv.slice(2).flatMap(expandTarget);

if (targets.length === 0) {
    console.log('Usage: node fix.js <file...>');
    process.exit(0);
}

let found = false;

for (const target of targets) {
    const filePath = path.resolve(target);
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        console.error(`Missing file: ${target}`);
        process.exitCode = 1;
        continue;
    }

    const content = fs.readFileSync(filePath, 'utf8');

    content.split(/\r?\n/).forEach((line, index) => {
        if (markers.some((marker) => line.includes(marker))) {
            found = true;
            console.log(`${target}:${index + 1}:${line}`);
        }
    });
}

if (!found) {
    console.log('No mojibake markers found.');
}
