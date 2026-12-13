const express=require('express'); const cors=require('cors'); const helmet=require('helmet'); const rateLimit=require('express-rate-limit');
const authRoutes=require('./routes/authRoutes'); const eventRoutes=require('./routes/eventRoutes'); const bookingRoutes=require('./routes/bookingRoutes'); const errorHandler=require('./middleware/errorHandler'); const AppError=require('./utils/AppError');
const app=express(); app.use(helmet()); app.use(cors({origin:process.env.CLIENT_URL?.split(',') || true})); app.use(express.json({limit:'10kb'}));
app.use('/api',rateLimit({windowMs:15*60*1000,limit:300,standardHeaders:true,legacyHeaders:false}));
app.get('/api/health',(req,res)=>res.json({success:true,message:'Event Ticket Booking API is running'}));
app.use('/api/auth',authRoutes); app.use('/api/events',eventRoutes); app.use('/api/bookings',bookingRoutes);
app.use((req,res,next)=>next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`,404))); app.use(errorHandler);
module.exports=app;
