const http = require('http');

console.log('I was here');

const requestHandler = (req, res) => {
    console.log('Request Received',req.url, req.mathod, req.headers);

    // res.setHeader('Context-Type', 'text/html');
    // res.write('<!DOCTYPE html>');
    // res.write('<html lang="en">');
    // res.write('<head>');
    // res.write('<title>Document</title>');
    // res.write('</head>');
    // res.write('<body>');
    // res.write('<h1>Welcome to First Server</h1>');  
    // res.write('</body>');
    // res.write('</html>');
    // res.write('');

    res.write(`
        <!DOCTYPE html>
<html lang="en">
<head>
      <title>Document</title>
</head>
<body>
    <h1>Welcome to First Server</h1>
</body>
</html>
        `);
    res.end();
}
 
const server = http.createServer(requestHandler);
const Port = 3089;
server.listen(Port, () => {
    console.log(`Server running at : http://localhost:${3089}`);
});


//cd "5 NodeJs and ExpressJs\First Sample Server"