import React from 'react'
// function FwdInputRef() {
//   return (
//     <div>
      
//     </div>
//   )
// }
const FwdInputRef = React.forwardRef((props, ref) => {
    console.log(ref);
    return (
        <div>
          <input ref={ref}/>
        </div>
      )
})

export default FwdInputRef
