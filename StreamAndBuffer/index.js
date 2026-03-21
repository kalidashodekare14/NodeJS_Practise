const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.write('<html><head><title>Form</title></head>');
        res.write(
            `
            <body>
                <form method="post" action="/process">
                    <input name="messege"></input>
                </form>
            </body>
            `
        );
        res.end();
    } else if (req.url === '/process' && req.method === 'POST') {
        const body = [];
        req.on('data', (chunk) => {
            body.push(chunk);
        });
        req.on('end', () => {
            console.log('stream finished');
            const parseBody = Buffer.concat(body).toString();
            console.log(parseBody);
        });
        res.write('Thank you so much for submitting');
        res.end();
    } else {
        res.write('Not found page');
        res.end();
    }
});

server.listen(3000);

console.log('listening on port 3000');

// const fs = require('fs');

// const ourReadStream = fs.createReadStream(`${__dirname}/bgdata.txt`);

// ourReadStream.on('data', (chunk) => {
//     console.log(chunk);
// });

// console.log('Hello everyone');
