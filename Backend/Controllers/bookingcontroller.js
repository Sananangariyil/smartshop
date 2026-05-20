import orderdata from "../Model/Bookingmodel.js";
import delivarydata from "../Model/Delivarymodel.js";
import { shopid } from "./shopcontroller.js";

export const ordernow = async (req, res) => {
    try {
        const { userid, shopid, productid, qty, totalprice,phone,address } = req.body;
        console.log(req.body);
        
        const newOrder = new orderdata({userid, shopid, productid, qty, totalprice, phone, address, status: "Pending"
        });
        const savedOrder = await newOrder.save();
        res.status(200).json(savedOrder);

    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error"}); 
    }
};


//see all booking
export const AllBookings = async (req, res) => {
   
   
  try {
    const id=req.params.id
  //  console.log(id,'shoploggg');

    const result = await orderdata.find({shopid:id}).populate('productid')
    
    console.log(result,'bookinggg');
    
    res.status(200).json({data:result});

  } catch (error) {
    console.log(error);
    
    res.status(500).json({message: "Server error"});
  }

};

//booking status update
export const BookingStatus = async (req, res) => {

  try {
    const { id } = req.params;
    // console.log(id,'iiiiid');
    
    const { status } = req.body;
    // console.log(status,'stttaaas');
    
    const result = await orderdata.findByIdAndUpdate(id,{ status },{ new: true });
    console.log(result,'upddddte');
    
    res.status(200).json({result});

  } catch (error) {
    console.log(error);
    
    res.status(500).json({ message: "Server error"});

  }
};

//show booking page delivaries(shopdash)
export const Alldelivaries = async (req, res) => {
try {
    const id=req.params.id
   console.log(id,'shoploggg');

    const result = await delivarydata.find({shopid:id})
    console.log(result,'delialll');
    
    res.status(200).json({data:result});

  } catch (error) {
    console.log(error);
    
    res.status(500).json({message: "Server error"});
  }

};

//delivery boy assign shop 
export const assignDeliveryBoy = async (req, res) => {

    try {

        const bookingid = req.params.id;

        const {delivaryboy} = req.body;

        console.log(
            bookingid,
            "booking id"
        );

        console.log(delivaryboy,"delivery boy id");

        const updated =
            await orderdata.findByIdAndUpdate(
                bookingid,
                {
                    delivary:delivaryboy,
                    status: "Assigned"
                },
                {
                    new: true
                }
            );

        console.log(updated);

        return res.status(200).json({
            message:
                "Delivery assigned",
            data: updated
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message:
                "Server error"
        });
    }
};


//deliveryboy seen in delivary dash
export const getDeliveryOrders =
async (req, res) => {

    try {

        const deliveryid = req.params.id;
        // console.log(deliveryid,'delivery id');        

        const orders = await orderdata.find({delivary:deliveryid})
            .populate("productid")
            .populate("delivary")
            // console.log(orders,'delivary order');
            

        return res.status(200).json({
            data: orders
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

//order deliverd
export const deliveredOrder =
async (req, res) => {

    try {
        const bookingid = req.params.id;
        console.log( bookingid, "bookid");
        const updated = await orderdata.findByIdAndUpdate(
                bookingid,
                { status: "Delivered"},
                { returnDocument: "after" }
            );
            console.log(updated,'deliverd update');
            
        return res.status(200).json({
            message: "Order delivered", data: updated
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({message: "Server error"});
    }
};



export const userOrders =
async (req, res) => {

    try {

        const userid =
            req.params.id;

        const orders =
            await orderdata
            .find({
                userid: userid
            })
            .populate("productid")
            .populate("delivary");

        return res.status(200).json({
            data: orders
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message:
                "Server error"
        });
    }
};