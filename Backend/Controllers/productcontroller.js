import productdata from "../Model/Productmodel.js";

export const createproduct=async (req,res)=>{
    try {
        const{productname,productdscrb,productprice,productqnty,shopid}=req.body
        const productimg=req.file;

        if(!productimg){
            return res.status(400).json({message:"image not required"})
        }
        const product=new productdata({productname,productimg:productimg.filename,productdscrb,productprice,productqnty,shopid});
        await product.save();

        res.status(200).json({ message: "Product added successfully" });

    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
        
    }

}

// product view each shop id wise
export const productview = async (req, res) => {
    const id=req.params.id
    
  try { 
    const result = await productdata.find({shopid:id});
    console.log(result);
    res.status(200).json(result);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'server error' });
  }
};

// Get single product for edit
export const productedit = async (
  req,
  res
) => {

  try {

    const id = req.params.id;

    const shop = await productdata.findById(
      id
    );

    res.status(200).json({
      shop
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }

};



// Update product
export const updateproduct = async (
  req,
  res
) => {

  try {

    const id = req.params.id;

    const {
      productname,
      productdscrb,
      productprice,
      productqnty
    } = req.body;


    const updateData = {

      productname,

      productdscrb,

      productprice,

      productqnty

    };


    if (req.file) {

      updateData.productimg =
        req.file.filename;

    }


    const result = await productdata.findByIdAndUpdate(

      id,

      updateData,

      { new: true }

    );


    console.log(
      result,
      "updated product"
    );


    res.status(200).json({

      message:
        "Product updated successfully"

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server error"

    });

  }

};



export const deleteproduct = async (
  req,
  res
) => {

  try {

    const id = req.params.id;

    const result = await productdata.findByIdAndDelete(
      id
    );

    console.log(
      result,
      "deleted product"
    );

    res.status(200).json({

      message:
        "Product deleted successfully"

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      message:
        "Server error"

    });

  }

};



export const viewall=async(req,res)=>{
  try {
     const id=req.params.id
    // console.log(id,"gettiddd");
    const result= await productdata.find()
    // console.log(result,"vieww");

    return res.status(200).json({result})
  } catch (error) {

    return res.status(500).json({message:"server error"})
  }
}


export const getsingleproduct = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id, "product id");

    const result = await productdata.findById(id);

    if (!result) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
    console.log(result, "product details");

    res.status(200).json({
      result
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });
  }
};


//rewies and rating
export const addReview =
async (req, res) => {
    try {
        const productid = req.params.id;
        console.log(productid,'idprodct');
        
        const {userid,username,rating,review} = req.body;
        const product = await productdata.findById(productid);

        if (!product) {
            return res.status(404).json({message:"Product not found"});
        }
        const alreadyReviewed =
            product.reviews.find(
                (r) =>
                r.userid.toString() === userid
            );
console.log(alreadyReviewed,'allready');

        if (alreadyReviewed) {
            return res.status(400).json({
                message:
                "Already reviewed"
            });
        }

        const newReview = {

            userid,
            username,
            rating,
            review

        };

        product.reviews.push(newReview);
        await product.save();
        return res.status(200).json({ message:"Review Added"});
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message:"Server error"});
    }
};