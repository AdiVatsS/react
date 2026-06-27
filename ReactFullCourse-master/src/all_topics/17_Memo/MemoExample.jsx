import React, { useCallback, useMemo, useState } from 'react'
import MemoChild from './MemoChild';

const MemoExample = () => {

  const [add, setAdd] = useState(0)
  const [minus, setMinus] = useState(100)

  const double = () => add*2;

   //* return memoized value : performance optimization hook
  let memoizedValue = useMemo(()=>{
    console.log("double func");
    return add*2;
    
  },[add])

  const display = () =>{
    console.log("I am Display");
    
  }


  //* return memoized function : performance optimization hook
  const memoizedFunc = useCallback(()=>{
    console.log("I am memoizedFunc");
    
  },[])

  return (
    <div>
      <h1>Memo Example</h1>
      <hr />
      <h1>button : {add}</h1>
      <button onClick={()=>setAdd(add+1)} className='bg-green-400'>
        increment
      </button>
      <hr />
      <h1>substraction : {minus}</h1>
      <button onClick={()=>setMinus(minus-1)} className='bg-red-400'>decrement</button>
      <hr />
      <h1>Double : {memoizedValue}</h1>
      <hr />
      <MemoChild display={memoizedFunc}/>
    </div>
  )
}

export default MemoExample
