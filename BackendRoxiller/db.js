require("dotenv").config();


let mysql=require("mysql2");

let conn=mysql.createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    database:process.env.DB_NAME,
    password:process.env.DB_PASS,
});

conn.connect((err)=>{
    if(err)
    {
        console.log("Database not Connected",err);
        
    }
    else{
        console.log("Database Connected");
    }
});

module.exports=conn;