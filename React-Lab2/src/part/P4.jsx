import React from 'react'
import ft from '../assets/fruit.png'

const P4 = () => {
  return (
    <div className="min-h-screen bg-gray-700 flex items-center justify-center
    overflow-hidden"
      id="P4">
      <div className="container place-items-center grid grid-cols-1 
        md:grid-cols-2 items-center py-20 md:py-5">
        <div className="max-w-md py-15 md:py-10 px-15 md:px-10 md:ml-20 order-2 md:order-1">
          <h1 className="text-white text-5xl font-bold mb-4">
            The <span className="text-pink-400 text-5xl font-bold mb-4">Sweet</span>
          </h1>
          <div className="text-white text-xl">
            ฝึกซ้อมการเขียนโค้ด React Tailwind โดยยึดแนวทางการเขียนจากเว็ป Portfolio ที่เรียนจาก Youtube{' '}
            <a
              href="https://smilecat42.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 underline underline-offset-4 hover:text-pink-300"
            >
              MyPortfolio
            </a>{' '}
            มาเขียนด้วยตัวเองแบบไม่ใช้ AI ในการช่วยเขียน
          </div>
          <div className="text-white text-xl">
            Practicing write code React Tailwind based on{' '}
            <a
              href="https://smilecat42.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 underline underline-offset-4 hover:text-pink-300"
            >
              MyPortfolio
            </a>{' '}
            learned from YouTube become by myself without AI.
          </div>
        </div>
        <div className="order-1 md:order-2">
          <img src={ft}
            className="w-64" />
        </div>
      </div></div>
  )
}

export default P4
