import Button from "@mui/material/Button";
import { RiMenu2Fill } from "react-icons/ri";
import { FaAngleDown } from "react-icons/fa";
import { Link } from "react-router-dom";
import { GoRocket } from "react-icons/go";
import { useState } from "react";
import CategoryPanel from "./CategoryPanel";



const Navigation = () => {
    const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <nav className="py-2">
       <div className="container flex items-center justify-end gap-8">
        <div className="col_1 w-[20%]">
         <Button className="!text-black !font-extrabold gap-2 w-full"
          onClick={() => setOpenDrawer(true)}
          >
        <RiMenu2Fill className="!text-black !text-lg"/>Shop By Categories
        <FaAngleDown className="text-[14px] ml-auto"/>
        </Button>   
        </div>

        <div className="col_2 w-[60%]">
        <ul className="flex items-center gap-7">
            <li className="list-none">
                <Button><Link to="/" className="link transition text-[16px] font-[500]">Home</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/fashion" className="link transition text-[16px] font-[500]">Fashion</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/electronic" className="link transition text-[16px] font-[500]">Elecrtonics</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/bags" className="link transition text-[16px] font-[500]">Bags</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/footwear" className="link transition text-[16px] font-[500]">FootWear</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/beauty" className="link transition text-[16px] font-[500]">Beauty</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/groceries" className="link transition text-[16px] font-[500]">Groceries</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/groceries" className="link transition text-[16px] font-[500]">Wellness</Link></Button>
            </li>

            <li className="list-none">
                <Button><Link to="/groceries" className="link transition text-[16px] font-[500]">Jewellery</Link></Button>
            </li>
        </ul>   
        </div>


        <div className="col_2 w-[20%]">
            <p className="text-[14px] font-[500] flex justify-end gap-2 mb-0 mt-0"><GoRocket className="text-[20px]"/> Free International Delivery</p>
        </div>
       </div>

       {/* categorypanel */}
       <CategoryPanel open={openDrawer} onClose={() => setOpenDrawer(false)}/>
    </nav>
  )
}
export default Navigation;
