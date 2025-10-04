import React, { Component } from 'react'
import Loading from './Loading2.gif'

const Spinner = () => {
  
    return (
      <div className='text-center'>
         <img src={Loading} alt="Loading" />
      </div>
    )
  
}

export default Spinner
