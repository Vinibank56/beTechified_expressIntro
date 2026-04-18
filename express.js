

const express= require("express");
const app= new express();
const port=3000;

app.use(express.json); // json parser helps us have access to the req body else we wont be able to access the body. its a middleware necessary if we are working with request body.

app.use((req, res, next)=>{
    console.log('${req.method} ${req.url}: ${new Date()}' ); // a custom made middleware that logs every request
    next(); // strictly important so it can go to the next middleware/pipeline
});
//arrange the middleware in accordance

app.get("/user/:uid", (req,res)=>{
    const id= req.params.uid;
    console.log(id);
    res.send('this is my id: $id');
});

app.get("/user/search", (req,res)=>{
    const searchResult=req.query;
    console.log(searchResult);
    res.send('this is my id: $id');
});
app.get("/", (req,res)=>{
    const message=res.json({hello: 'mr man'});
    console.log(message);
});

app.post("/echo", (req,res)=>{
    res.json({echoed:req.body});
});

app.listen(port, ()=> console.log("server is up on my port 3000"));

