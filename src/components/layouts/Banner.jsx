import React from 'react'
import Heading from '../Heading'
import Container from '../Container'
import Button from '../Button'

const Banner = () => {
  return (
    <>
    
    <div className="bg-[url('/src/assets/Banner.jpg')] py-[200px] ">
    <Container>
    <Heading  text = "We Are #Digital# Marketing Agency" />
    <p className='text-3xl w-2xl text-[#6C7D93] mt-5'>
        Use customer data to build great and solid product experiences that convert. Digital marketing’s development has changed the way brands and businesses use technology for marketing. 
    </p>
     <Button btnTxt = {"get free quoto"} className={'text-white hover:border-l-amber-300 mt-7'}/>
    </Container>
    </div>
    
    
  
    </>
  )
}



export default Banner