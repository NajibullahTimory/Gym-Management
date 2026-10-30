import React from 'react'

function Notfound() {
  return (
       <main className='h-screen bg-cyan-200 flex justify-center items-center flex-col' style={{
      backgroundImage: 'url(/image/1.jpg)',
      backgroundSize: 'cover'
    }}>
      <div><h1 id='imo'></h1></div>

      <div>
          <h1 id='ero' style={{
            fontFamily: 'Righteous',
        
            
          }}>404</h1>

      </div>
      <div>
        <p className=' text-3xl bg-[#FF0000] rounded-xl' style={{
          fontFamily: 'Righteous',
        }}>Page is Not Found.‼</p>
      </div>
      <div>
        <p className='p-4 text-blue-500'>We can't find the page you were looking for. </p>
      </div>
      <div className='w-3/10 p-4'>
        <button className='w-full bg-cyan-600 hover:cursor-pointer hover:bg-cyan-500 hover:scale-102 rounded-xl ' style={{fontFamily: 'Righteous'}}>Go to home page</button>
      </div>
    </main>
  )
}

export default Notfound