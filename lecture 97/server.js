import express from "express"
import products from "./products.json" with { type: "json" };
const students = [
  {
    id: 1,
    name: "anshu",
    age: 8,
  },
  {
    id: 2,
    name: "anant",
    age: 34,
  },
  
  {
    id: 3,
    name: "nobita",
    age: 38,
  },
  {
    id: 4,
    name: "sunio",
    age: 80,
  },
  {
    id: 5,
    name: "priya",
    age: 18,
  },
];

const server=express();
server.get("/",(req,res)=>{
res.send("home")
})
server.get("/about",(req,res)=>{
res.send("about");
})
server.get("/products",(req,res)=>{
res.send("products");
})
// server.get("/products/3", (req, res) => {
//   let student=students.find((str)=>
//     str.id==3
//   );
//   res.json(student);
// });


// server.get("/products/:id", (req, res) => {
//   const {id}=req.params;
//   console.log(req.params);

//   console.log(id);
//   let student=students.find((str)=>
//     str.id===Number(id)
//   );
//   if(student){
//      return res.json(student);
//   }
//   else{
//       res.status(404).json({
//         message:"student not found"
//       })
//   }

// });



server.get("/products/:id", (req, res) => {
  const { id } = req.params;

  let student = students.find((str) => str.id === Number(id));

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json(student);
});
server.listen(3000,()=>{
    console.log("server start hogya hai on port number 3000");
})