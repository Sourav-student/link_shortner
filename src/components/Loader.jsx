import React from 'react'
import { RotatingLines } from 'react-loader-spinner'

const Loader = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-black text-white px-6 py-18">
      <RotatingLines
        visible={true}
        height="96"
        width="96"
        color='white'
        strokeWidth="5"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{}}
        wrapperClass=''
      />
    </div>
  )
}

export default Loader;