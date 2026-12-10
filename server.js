const http = require('http');
const { sum } = require('./src/math');

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
    res.end(`Salom! 2 + 3 = ${sum(2, 3)}\n`);
}).listen(port, () => console.log(`Server ${port}-portda ishlayapti`));