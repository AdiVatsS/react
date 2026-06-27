import React from 'react'

const Hoc = (wrapper) => {
    let data = "hello react";
  return ()=>{
    return <wrapper data={data}/>
  }
}

export default Hoc;
