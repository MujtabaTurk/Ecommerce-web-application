import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProduct from "../components/RelatedProduct";

const Product = () => {
  const { productId } = useParams();
  const { products, currency,addToCart } = useContext(ShopContext);
  const [productData, setproductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setproductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [products]);
  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity opacity-100 duration-500 ease-in ">
      {/* Products Data */}
      <div className="flex sm:flex-row flex-col gap-12 sm:gap-12">
        {/* Products Image */}
        <div className="flex flex-1 flex-col-reverse sm:flex-row gap-3">
          <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal  sm:w-[18.7%] w-full">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-[24%]  sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer"
                alt=""
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img className="w-full h-auto" src={image} alt="" />
          </div>
        </div>
        {/* Product Info */}
        <div className="flex-1">
          <h1 className="mt-2 font-medium text-2xl">{productData.name}</h1>
          <div className="flex items-center gap-1 mt-2">
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_icon} className="w-3.5" alt="" />
            <img src={assets.star_dull_icon} className="w-3.5" alt="" />
            <p className="pl-2">(122)</p>
          </div>
          <p className="mt-3 text-3xl font-medium">
            {currency}
            {productData.price}
          </p>
          <p className="mt-5 text-gray-500 md:w-4/5">
            {productData.description}
          </p>
          <div className="flex flex-col my-8 gap-4">
            <p>Select Sizes</p>
            <div className="flex gap-2">
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-200 ${
                    item === size ? "border-orange-500" : ""
                  } hover:border-orange-500`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className="bg-black text-white px-8 py-3 text-sm active:bg-gray-700">
            ADD TO CART
          </button>
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% ORIGNAL PRODUCT</p>
            <p>CASH ON DELIVERY IS ALSO AVAILABLE</p>
            <p>EASY RETURN & EXCHANGE POLICY WITHIN 7 DAYS</p>
          </div>
        </div>
      </div>
      {/* DESCRIPTION & REVIEW SECTION */}
      <div className="mt-20">
        <div className="flex
        ">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews(121)</p>
        </div>
        <div className="flex flex-col gap-4 border py-6 px-6 text-gray-500 text-sm">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat eaque nobis atque? Blanditiis voluptatum enim id quasi consequuntur architecto culpa? Doloremque laudantium veniam vel laborum voluptates quas similique architecto eveniet.</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit ipsam autem deleniti veritatis debitis enim, inventore esse totam perspiciatis nam labore harum tempore, cumque, repellat eius corrupti sit sed. Illum</p>
        </div>
      </div>
<RelatedProduct category={productData.category} subCategory={productData.subCategory}/>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
