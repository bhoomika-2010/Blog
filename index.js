import express from "express"
import bodyParser from "body-parser"


let blogs = []
let counter=0
const app = express()
const port = 3000

app.use(bodyParser.urlencoded({extended:true}))
app.use(express.static("public"))

app.get("/", (req, res)=>{
    res.render("index.ejs", {
        title: blogs
    })
})

app.get("/about", (req, res)=>{
    res.render("about.ejs")
})

app.post("/submit", (req, res)=>{
    counter++;
    blogs.push({id: counter, title: req.body["title-blog"], body: req.body.blog})
    console.log(blogs)
    res.redirect('/')
})

app.get("/blog/:id", (req, res)=>{
    let isThere=0
    for(let i=0; i<blogs.length; i++){
        if(blogs[i].id==req.params.id){
            res.render("blog.ejs", {
                id: req.params.id,
            title: blogs[i].title,
            body: blogs[i].body
            
    })
    isThere=1
    break
        }
    }
    if(isThere==0){
        res.send("This blog doesnt exist")
    }
    
})

app.get("/edit/:id", (req, res)=>{
    for(let i=0; i<blogs.length; i++){
        if(blogs[i].id==req.params.id){
            res.render("edit.ejs",{
                id: req.params.id,
                title:blogs[i].title,
                content: blogs[i].body
            })
        }}
    
})

app.post("/edit/:id", (req, res)=>{
    for(let i=0; i<blogs.length; i++){
        if(req.params.id==blogs[i].id){
            blogs[i].title = req.body["blog-title"]
            blogs[i].body = req.body["blog-content"]
            res.redirect("/blog/"+req.params.id)
            break
        }
    }
 
})

app.post("/delete/:id", (req, res)=>{
    
    for(let i=0; i<blogs.length; i++){
        if(blogs[i].id==req.params.id){
            blogs.splice(i, 1)
            console.log(blogs)
            res.redirect("/")
        }
    }
})


app.get("/create", (req, res)=>{
    res.render("create.ejs")
})






app.listen(port, ()=>{
    console.log("server running on port: "+ port)
})