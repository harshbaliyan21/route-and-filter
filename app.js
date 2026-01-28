const express=require('express');
const app=express();

app.use(express.json());


const ordersRouter=require('./routes/books');


app.use('/books', ordersRouter);

app.listen(3000,()=>{
	console.log('Server is running on http://localhost:3000');
});