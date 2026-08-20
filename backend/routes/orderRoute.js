import express from 'express'
import authMiddleware from '../middleware/auth.js'
import { placeOrder , verifyPayment , userOrders, listOrders, updateStatus} from '../controllers/orderController.js'

const orderRouter = express.Router()
//Create order
orderRouter.post("/place",authMiddleware,placeOrder)
//Verify razorpay payment
orderRouter.post("/verify",verifyPayment)
orderRouter.post("/userOrders",authMiddleware,userOrders)
orderRouter.get("/list",listOrders)
orderRouter.post("/status",updateStatus)

export default orderRouter;