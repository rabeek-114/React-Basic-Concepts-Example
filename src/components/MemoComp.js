import React from 'react'

function MemoComp({name}) {
    console.log('React memo rendering component');
  return (
    <div>
      {name}
    </div>
  )
}

export default React.memo(MemoComp)
