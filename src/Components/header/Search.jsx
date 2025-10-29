import React from "react";
import "../../App.css";
import Button from "@mui/material/Button";
import { FaSearch } from "react-icons/fa";

const Search = () => {
  return (
    <>
      <div className="searchBox w-[100%] h-[50px] bg-[#e5e5e5] rounded-[8px] relative p-2 ">
        <input
          type="text"
          placeholder="Search for products.."
          className=" w-[100%] h-[40px] p-2 bg-transparent focus:outline-none text-[15px] "
        />
        <Button className="!absolute top-[5px] right-[5px] z-50 !w-[37px] !min-w-[37px] h-[37px] !rounded-full !text-black">
          <FaSearch className="!text-black" />
        </Button>
      </div>
    </>
  );
};
export default Search;
