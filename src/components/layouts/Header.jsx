import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import Image from '../Image'
import logo from '../../assets/Logo.png'
import { IoIosArrowDown } from "react-icons/io";
import Button from '../Button'


const Header = () => {
  return (
   
<>
<Container>
<Flex className={"justify-between"}>
     <div className="">
      <Image src={logo}/>
     </div>
      <div className="">
        <ul className='flex items-center gap-x-9'>
          <li className='flex items-center hover:text-[#FF7628]'>Home <IoIosArrowDown/></li>
          <li className='flex items-center hover:text-[#FF7628]'>Home <IoIosArrowDown/></li>
          <li className='flex items-center hover:text-[#FF7628]'>Home <IoIosArrowDown/></li>
          <li className='flex items-center hover:text-[#FF7628]'>Home <IoIosArrowDown/></li>


        </ul>
      </div>
      <div className="">
        <Button btnTxt={"Contact Us"} className={'text-white hover:border-l-amber-300'}/>
      </div>
</Flex>
</Container>
</>
   
  )
}

export default Header