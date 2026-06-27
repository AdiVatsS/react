import React from 'react'
import ChildA1 from './ChildA1'

const ChildrenProps = () => {
  return (
    <div>
      <h1>Learn Children-props</h1>
      <ChildA1>
        <h2>Send  me to child comp</h2>
        <h3>hello react</h3>
      </ChildA1>
    </div>
  )
}

export default ChildrenProps
