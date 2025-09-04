const http=require('http')
const server=http.createServer((req,res)=>{
    const url=req.url;
    if(url==='/welcome'){
        res.writeHead(200,{"content-type":"text/html"});
        res.write('<html><head><title>e-commerce</title></head>');
        res.write('<body><h1>Welcome to our E-commerce app</h1></body></html>');
        res.end();
    }
    else if(url==='/cart'){
        res.writeHead(200,{"content-type":"text/html"});
        res.write('<html><head><title>carts</title></head>');
        res.write('<body><h1>Samsung s24</h1><p>price:100000</body></html>');
        res.end();
    }
    else{
        res.writeHead(404,{"content-type":"text/html"});
        res.write('<html><head><title>Error</title></head></html>');
        res.write('<body><h1>Error 404</body>');
        res.end();
    }
});
server.listen(3000,()=>{
    console.log("running successfully");
});