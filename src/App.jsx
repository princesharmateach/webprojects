import React from 'react'

const App = (props) => {
  return (
    <div>
      <nav className='flex flex-wrap justify-around items-center capitalize  bg-sky-200 p-3 rounded-sm'>
        <div><h1>payal</h1></div>
        <div className='flex flex-wrap justify-around items-center gap-2.5'>
          <a href="">home</a>
          <a href="">about</a>
          <a href="">service</a>
          <a href="">conect</a>
        </div>
      </nav>
    </div>
  )
}

export default App
