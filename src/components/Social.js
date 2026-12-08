import React, { Component } from 'react'
import { Link } from "react-router-dom";
function Social  ()  {
    
  return(
    <div className='social'>
        <Link to="https://max.ru/"  target="_blank" > 
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="40" height="40">
                <defs>
                    <linearGradient id="b">
                    <stop offset="0" stopColor="#00f" />
                    <stop offset="1" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="a">
                    <stop offset="0" stopColor="#4cf" />
                    <stop offset=".662" stopColor="#53e" />
                    <stop offset="1" stopColor="#93d" />
                    </linearGradient>
                    <linearGradient
                    id="c"
                    x1="117.847"
                    x2="1000"
                    y1="760.536"
                    y2="500"
                    gradientUnits="userSpaceOnUse"
                    href="#a"
                    />
                    <radialGradient
                    id="d"
                    cx="-87.392"
                    cy="1166.116"
                    r="500"
                    fx="-87.392"
                    fy="1166.116"
                    gradientTransform="rotate(51.356 1551.478 559.3)scale(2.42703433 1)"
                    gradientUnits="userSpaceOnUse"
                    href="#b"
                    />
                </defs>
                <rect width="1000" height="1000" fill="url(#c)" ry="249.681" />
                <rect width="1000" height="1000" fill="url(#d)" ry="249.681" />
                <path
                    fill="#fff"
                    fillRule="evenodd"
                    d="M508.211 878.328c-75.007 0-109.864-10.95-170.453-54.75-38.325 49.275-159.686 87.783-164.979 21.9 0-49.456-10.95-91.248-23.36-136.873-14.782-56.21-31.572-118.807-31.572-209.508 0-216.626 177.754-379.597 388.357-379.597 210.785 0 375.947 171.001 375.947 381.604.707 207.346-166.595 376.118-373.94 377.224m3.103-571.585c-102.564-5.292-182.499 65.7-200.201 177.024-14.6 92.162 11.315 204.398 33.397 210.238 10.585 2.555 37.23-18.98 53.837-35.587a189.8 189.8 0 0 0 92.71 33.032c106.273 5.112 197.08-75.794 204.215-181.95 4.154-106.382-77.67-196.486-183.958-202.574Z"
                    clipRule="evenodd"
                />
                </svg>
        </Link>
        <Link to="https://t.me/" target="_blank">
                 <svg
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      version="1.1"
      id="telegram-logo-layer"
      x="0px"
      y="0px"
      viewBox="0 0 1000 1000"
      xmlSpace="preserve"
    >
      <defs>
        <linearGradient
          id="telegram-gradient"
          gradientUnits="userSpaceOnUse"
          x1="1.0269"
          y1="1000.583"
          x2="1.0269"
          y2="999.5904"
          gradientTransform="matrix(1000 0 0 -1000 -526.9451 1000583)"
        >
          <stop offset="0" stopColor="#2AABEE" />
          <stop offset="1" stopColor="#229ED9" />
        </linearGradient>
      </defs>
      <g id="Artboard">
        <circle
          id="Oval"
          cx="500"
          cy="500"
          r="500"
          fill="url(#telegram-gradient)"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <path
          id="Path-3"
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M226.3,494.7c145.8-63.5,243-105.4,291.6-125.6c138.9-57.8,167.7-67.8,186.5-68.1   c4.1-0.1,13.4,1,19.4,5.8c5.1,4.1,6.5,9.6,7.1,13.5s1.5,12.8,0.8,19.7c-7.5,79.1-40.1,270.9-56.6,359.5c-7,37.5-20.8,50-34.2,51.3   c-29,2.7-51.1-19.2-79.2-37.6c-44-28.8-68.9-46.8-111.6-75c-49.4-32.5-17.4-50.4,10.8-79.6c7.4-7.6,135.3-124,137.8-134.6   c0.3-1.3,0.6-6.2-2.3-8.8s-7.2-1.7-10.4-1c-4.4,1-74.7,47.5-210.9,139.4c-20,13.7-38,20.4-54.2,20c-17.9-0.4-52.2-10.1-77.7-18.4   c-31.3-10.2-56.2-15.6-54-32.8C190.3,513.3,202.7,504.1,226.3,494.7z"
        />
      </g>
    </svg>
        </Link>
    </div>
  )
}
export default Social;
