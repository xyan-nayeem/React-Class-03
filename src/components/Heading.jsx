import React from 'react'

const Heading = ({className, text}) => {
    let amin = text.replace("#", "<span class='one'>").replace("#", "</span>");

  return <h1 className='text-7xl w-2xl mb-[100px] leading-[130%]' dangerouslySetInnerHTML={{__html : amin}}></h1>;

};

export default Heading