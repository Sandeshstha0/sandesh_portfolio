import React from 'react'

export default function index(aboutRef,data) {
  return (
     <div
          className="
            mt-20
            laptop:mt-40
            p-2
            laptop:p-0
          "
          ref={aboutRef}
        >
          <h1
            className="
              tablet:m-10
              text-2xl
              tablet:text-3xl
              font-bold
              text-white
            "
          >
            About<span className="text-blue-500">.</span>
          </h1>

          <p
            className="
              tablet:m-10
              mt-5
              text-xl
              laptop:text-3xl
              leading-relaxed
              text-blue-100/80
              w-full
              laptop:w-3/5
            "
          >
            {data.aboutpara}
          </p>
        </div>
  )
}
