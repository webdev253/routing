// Post create user

app.post("/create-user",(req, res)=>{
    const {id, name, email} = req.body;
    const existUser = req.find((user) => user.id === id);
    if(existUser){
        return res.status()
    }
})