import React, { memo } from 'react'

const MemoChild = (props) => {
    console.log("I Am MemoChild");
    
  return (
    <div>
      MemoChild
    </div>
  )
}

export default memo(MemoChild);
// export default React.memo(MemoChild);
