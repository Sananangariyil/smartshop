import axios from "axios";
import React, {useEffect,useState} from "react";
import {Form,Button,Container} from "react-bootstrap";
import {useNavigate,useParams} from "react-router-dom";

function Editview() {

  const [productname,setproductname] = useState("");
  const [productimg,setproductimg] = useState(null);
  const [productdscrb,setproductdscrb] = useState("");
  const [productprice,setproductprice] = useState("");
  const [productqnty,setproductqnty] = useState("");
  const navigate =useNavigate();

  const { id } = useParams();


  // Get old data
  const fetchdata = async () => {
    try {
      const result = await axios.get( `http://localhost:5000/product/getviewedit/${id}`);
      // console.log(result);
      const mypro =result.data.shop;

      setproductname(mypro.productname || "");
      setproductdscrb(mypro.productdscrb || "");
      setproductprice(mypro.productprice || "");
      setproductqnty(mypro.productqnty || "");

    } catch (error) {
      console.log(error);
    }
  };


  useEffect(() => {
    fetchdata();
  }, []);

  // Update product
  const productupdate = async (event) => {
      event.preventDefault();

      const confirmEdit = window.confirm( "Are you sure you want to update?");
      if (!confirmEdit) {
        return;
      }

      try {
        const formData = new FormData();

        formData.append("productname",productname);
        formData.append("productdscrb",productdscrb);
        formData.append("productprice",productprice);
        formData.append("productqnty",productqnty);

        if (productimg) {
          formData.append("productimg",productimg);
        }
        await axios.put(`http://localhost:5000/product/updateproduct/${id}`,formData);

        alert("Product updated successfully");
        navigate("/productview");

      } catch (error) {
        console.log(error);
      }
    };


  return (

    <Container className="mt-5">
      <Form onSubmit={productupdate}>

        <Form.Group className="mb-3">
          <Form.Label>Product Name</Form.Label>
          <Form.Control value={productname} onChange={(e) => 
            setproductname(e.target.value)}/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Product Image</Form.Label>
          <Form.Control type="file" onChange={(e) =>
            setproductimg(e.target.files[0])}/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label> Description</Form.Label>
          <Form.Control value={productdscrb} onChange={(e) =>
            setproductdscrb(e.target.value)}/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control value={productprice} onChange={(e) =>
            setproductprice(e.target.value)}/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Quantity</Form.Label>
          <Form.Control value={productqnty} onChange={(e) =>
              setproductqnty(e.target.value)}/>
        </Form.Group>

        <Button type="submit">Update Product</Button>
      </Form>
    </Container>
  );
}

export default Editview;
