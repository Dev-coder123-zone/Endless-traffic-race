import express from 'express'
const port = process.env.PORT || 3000;
const App = express();

App.get('/', (req, res) => {
    res.send('hello from server');
})

App.get("/name", (req, res) => {
    res.send("banty bhai");
})

App.get("/api/jokes", (req, res) => {
    const jokes = [{
            id: 1,
            title: "a joke",
            content: "This is a joke"
        },
        {
            id: 2,
            title: "another joke",
            content: "this is another joke"
        },
        {
            id: 3,
            title: "a third joke",
            content: "this is a third joke"
        },{
            id:4,
            title:'a universe',
            content:"black hole "
        }
    ]

    res.send(jokes);
})


App.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
})