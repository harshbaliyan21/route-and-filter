const express=require('express');
const app=express();

app.use(express.json());

const usersRouter=require('./routes/users');
const ordersRouter=require('./routes/orders');

app.use('/users', usersRouter);
app.use('/orders', ordersRouter);

app.listen(3000,()=>{
	console.log('Server is running on http://localhost:3000');
});