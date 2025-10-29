import Button from "@mui/material/Button";
import { RiMenu2Fill } from "react-icons/ri";
import { FaAngleDown } from "react-icons/fa";
import { Link } from "react-router-dom";


const Navigation = () => {
  return (
    <nav className="py-2">
       <div className="container flex items-center justify-end gap-8">
        <div className="col_1 w-[20%]">
         <Button className="!text-black !font-extrabold gap-2 w-full ">
        <RiMenu2Fill className="!text-black !text-lg"/>Shop By Categories
        <FaAngleDown className="text-[14px] ml-auto"/>
        </Button>   
        </div>

        <div className="col_2 w-[80%]">
        <ul className="flex items-center gap-7">
            <li className="list-none">
                <Link to="/" className="link transition text-[16px] font-[500]">Home</Link>
            </li>

            <li className="list-none">
                <Link to="/fashion" className="link transition text-[16px] font-[500]">Fashion</Link>
            </li>

            <li className="list-none">
                <Link to="/electronic" className="link transition text-[16px] font-[500]">Elecrtonics</Link>
            </li>

            <li className="list-none">
                <Link to="/bags" className="link transition text-[16px] font-[500]">Bags</Link>
            </li>

            <li className="list-none">
                <Link to="/footwear" className="link transition text-[16px] font-[500]">FootWear</Link>
            </li>

            <li className="list-none">
                <Link to="/beauty" className="link transition text-[16px] font-[500]">Beauty</Link>
            </li>

            <li className="list-none">
                <Link to="/groceries" className="link transition text-[16px] font-[500]">Groceries</Link>
            </li>
        </ul>   
        </div>
       </div>
    </nav>
  )
}
export default Navigation;
