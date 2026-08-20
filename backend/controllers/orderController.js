import orderModel from "../models/orderModel.js"
import userModel from "../models/userModel.js"
import Razorpay from 'razorpay'
import crypto from 'crypto'

//Razorpay Instance
const razorpay = new Razorpay({
   key_id:process.env.RAZORPAY_kEY_ID ,
   key_secret:process.env.RAZORPAY_kEY_SECRET
})

//Placing User Order for frontend
const placeOrder = async(req,res)=>{
   try {
    const {userId,items,amount,address} = req.body
    // 1.Create order in mongoDB - Mongodb automatically generates [newOrder._id] which used later
    const newOrder  = new orderModel({
        userId:req.body.userId,
        items:req.body.items,
        amount:req.body.amount,
        address:req.body.address
    })
    await newOrder.save() //Saving order details in neworder

    //2.Create Razorpay order
    const USD_TO_INR = 85;
    const amountInINR = Math.round(req.body.amount * USD_TO_INR)
    const options = {
        amount: amountInINR * 100,
        currency: "INR",
        receipt: `receipt_${newOrder._id}`
    }
    const razorpayOrder = await razorpay.orders.create(options)
    newOrder.razorpayOrderId=razorpayOrder.id;
    await newOrder.save()

    //3.Send Razorpay order details to frontend
    res.json({success:true , orderId:newOrder._id,razorpayOrderId:razorpayOrder.id,
        amount:razorpayOrder.amount,currency:razorpayOrder.currency
    })

   } catch (error) {
     console.log(error)
    res.json({success: false,message:"Error while placing order"})
     
   }
}
//Verify payment
const verifyPayment = async(req,res)=>{
    try {
        const {razorpay_order_id,razorpay_payment_id,razorpay_signature} = req.body
        //Find mongoDB order
        const order = await orderModel.findOne({
            razorpayOrderId:razorpay_order_id
        })
        if(!order){
            return res.json({success:false,message:"Order not found"})
        }
        //Generate Razorpay signature
        const generatedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_kEY_SECRET)
        .update(razorpay_order_id + "|" + razorpay_payment_id).digest("hex")

        if (generatedSignature !== razorpay_signature) {
            return res.json({success: false,message: "Payment verification failed" });
        }
        // Payment verified
        order.payment = true;
        order.razorpayPaymentId = razorpay_payment_id;
        order.status = "Food Processing";
        await order.save();

        // Clear cart
        await userModel.findByIdAndUpdate(order.userId,{ cartData: {}});
        res.json({success: true,message: "Payment verified successfully"});

    } catch (error) {
        res.json({success: false,message: "Payment verification error"});
    }
}
//User orders for frontend
const userOrders = async(req,res)=>{
    try {
        const orders = await orderModel.find({userId:req.body.userId});
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
  
}
//Find all the orders for all the users
//Listing order for admin panel
const listOrders = async(req,res)=>{
  try {
    const orders = await orderModel.find({})
    res.json({success:true,data:orders})
  } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error"})
  }
}
//api for updating order status
const updateStatus = async(req,res)=>{
   try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"Status Updated"})
   } catch (error) {
    console.log(error)
    res.json({success:false,message:"Error"})
   }
}

export {placeOrder,verifyPayment,userOrders,listOrders,updateStatus}