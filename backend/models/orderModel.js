import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
    userId:{type:String,required:true},
    items:{type:Array,required:true},
    amount:{type:Number,required:true},
    address:{type:Object,required:true},
    payment:{type:Boolean,default:false},
    razorpayOrderId:{type: String},
    razorpayPaymentId:{type: String},
    status:{type:String,default:"Food Processing"},
    date:{type:Date,default:Date.now()}
})

const orderModel = mongoose.model.order || mongoose.model("order",orderSchema)
export default orderModel;