import React from 'react'

function Banner() {
  return (
    <div className='h-[50vh] md:h-[60vh] bg-cover bg-center flex items-end' style={{backgroundImage :`url(https://i0.wp.com/www.smartprix.com/bytes/wp-content/uploads/2025/07/cover-23.jpg?ssl=1&quality=80&w=f)` }}>
      <div className='text-white text-xl w-full bg-red-900/60 p-1'>AVATAR : FIRE AND ASH</div>
    </div>
  )
}

export default Banner
