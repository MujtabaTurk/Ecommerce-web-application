import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

const Collection = () => {
  const { products , search ,showSearch} = useContext(ShopContext);
  const [showFilters, setShowFilters] = useState(false);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");
  const togleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };
  const togleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setSubCategory((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    let productCopy = products.slice();
    if (search && showSearch) {
      productCopy = productCopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if (category.length > 0) {
      productCopy = productCopy.filter(item =>
        category.includes(item.category)
      );
    }
    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item =>
        subCategory.includes(item.subCategory)
      );
    }

    setFilterProduct(productCopy);
  };

const sortProduct = () =>{
  let fpCopy = filterProduct.slice()
  switch (sortType) {
    case "low-high":
      setFilterProduct(fpCopy.sort((a,b)=>(a.price - b.price)))
      break;
  case "high-low" :
    setFilterProduct(fpCopy.sort((a,b)=>(b.price - a.price)))
    break;
    default:
      applyFilter()
      break;
  }
}

  useEffect(() => {
    applyFilter();
  }, [category, subCategory,search,showSearch ]);
  useEffect(() => {
    sortProduct();
  }, [sortType]);

  // useEffect(()=>{
  //   console.log(subcategory)
  // },[subcategory])

  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* Filter Options */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilters(!showFilters)}
          className="my-2 text-xl flex items-center cursor-pointer gap-2"
        >
          FILTERS
          <img
            className={`h-3 sm:hidden ${showFilters ? "rotate-90" : ""}`}
            src={assets.dropdown_icon}
            alt=""
          />
        </p>
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${
            showFilters ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">CATEGORIES</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              
              <input
                className="w-3"
                type="checkbox"
                id="men"
                value={"Men"}
                onChange={togleCategory}
              />{" "}
              
              <label htmlFor="men">Men</label>
              {/* <label for="men" /> */}
            </p>

            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                value={"Women"}
                id="women"
                onChange={togleCategory}
              />{" "}
              <label htmlFor="women">Women</label>
              
            </p>

            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                id="kids"
                value={"Kids"}
                onChange={togleCategory}
              />{" "}
              
              <label htmlFor="kids">Kids</label>
            </p>
          </div>
        </div>

        {/* Sub CAT Filter */}

        <div
          className={`border border-gray-300 pl-5 py-3 my -5 mt-3   ${
            showFilters ? "" : "hidden"
          } sm:block`}
        >
          <p className="mb-3 text-sm font-medium">TYPE</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                id="topwear"
                value={"Topwear"}
                onChange={togleSubCategory}
              />
              <label htmlFor="topwear">Topwear</label>
              
            </p>

            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                id="bottomwear"
                value={"Bottomwear"}
                onChange={togleSubCategory}
              />
              <label htmlFor="bottomwear">Bottomwear</label>
              
            </p>

            <p className="flex gap-2">
              <input
                className="w-3"
                type="checkbox"
                id="winterwear"
                value={"Winterwear"}
                onChange={togleSubCategory}
              />
              <label htmlFor="winterwear">Winterwear</label>
              
            </p>
          </div>
        </div>
      </div>
      {/* side sort */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"All"} text2={"COLLECTIONS"} />
          {/* Product Sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className="border-2  border-gray-300 text-sm px-2 ">
            <option value="relevent">Sort By : Relevent</option>
            <option value="low-high">Sort By : Low To High</option>
            <option value="high-low">Sort By : High To Low</option>
          </select>
        </div>
        {/* Map products */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
          {filterProduct.map((item, index) => (
            <ProductItem
              key={index}
              name={item.name}
              id={item._id}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collection;
