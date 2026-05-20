import express from 'express'
import { AllBookings,  Alldelivaries,  assignDeliveryBoy,  BookingStatus,  deliveredOrder,  getDeliveryOrders,  ordernow, userOrders } from '../Controllers/bookingcontroller.js';

const router=express.Router()
router.post('/order',ordernow)
router.get("/all/:id", AllBookings);
router.put('/status/:id',BookingStatus)
router.get('/alldelivary/:id',Alldelivaries)
router.put('/assign/:id',assignDeliveryBoy)
router.get(
   "/deliveryorders/:id",
   getDeliveryOrders
);

router.put(
   "/delivered/:id",
   deliveredOrder
);
router.get(
   "/userorders/:id",
   userOrders
);

export default router;