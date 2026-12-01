const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.resolve(process.argv[2] || path.join(root, '_site'));
const pages = ['news', 'privacy', 'terms-of-service', 'rules-of-conduct'];

fs.mkdirSync(output, { recursive: true });
fs.cpSync(path.join(root, 'skin'), path.join(output, 'skin'), { recursive: true });
fs.copyFileSync(path.join(root, 'robots.txt'), path.join(output, 'robots.txt'));
fs.writeFileSync(path.join(output, '.nojekyll'), '');

for (const page of ['index.html', ...pages]) {
    const html = fs.readFileSync(path.join(root, page), 'utf8').replace(
        /href=(["'])(news|privacy|terms-of-service|rules-of-conduct)\1/g,
        (match, quote, route) => 'href=' + quote + route + '.html' + quote
    );
    const destination = page === 'index.html' ? page : page + '.html';
    fs.writeFileSync(path.join(output, destination), html);
}

for (const page of ['index.html', ...pages.map(page => page + '.html')]) {
    const html = fs.readFileSync(path.join(output, page), 'utf8');
    for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
        const asset = match[1].split('?')[0];
        if ((asset.startsWith('skin/') || asset.endsWith('.html')) &&
            !fs.existsSync(path.join(output, asset))) {
            throw new Error('Missing asset in ' + page + ': ' + asset);
        }
    }
}
console.log('GitHub Pages site built and local links verified: ' + output);