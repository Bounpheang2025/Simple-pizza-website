// "use client"
// import { useState, useEffect } from "react"

// // กำหนดเวลาหมดโปรโมชั่น
// const PROMO_END = new Date(Date.now()+ 5 * 60 * 60 * 1000)

// export default function Countdown() {
//   const [timeLeft, setTimeLeft] = useState({
//     hours: 0,
//     minutes: 0,
//     seconds: 0,
//   })

//   useEffect(() => {
//     const interval = setInterval(() => {

//       const now = new Date()                        // เวลาตอนนี้
//       const diff = PROMO_END.getTime() - now.getTime()  // เวลาที่เหลือ (ms)

//       if (diff <= 0) {
//         clearInterval(interval)  // หมดเวลา → หยุด
//         return
//       }

//       // แปลง ms → ชั่วโมง, นาที, วินาที  
//       const hours   = Math.floor(diff / (1000 * 60 * 60))
//       const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
//       const seconds = Math.floor((diff % (1000 * 60)) / 1000)

//       setTimeLeft({ hours, minutes, seconds })

//     }, 1000)

//     return () => clearInterval(interval)
//   }, [])

//   return (
//     <div className="flex gap-4 justify-center">
      
//       <div className="flex flex-col items-center bg-orange-500 text-white rounded-2xl px-6 py-4">
//         <span className="text-4xl font-bold">{String(timeLeft.hours).padStart(2, "0")}</span>
//         <span className="text-sm">Hours</span>
//       </div>

//       <div className="flex flex-col items-center bg-orange-500 text-white rounded-2xl px-6 py-4">
//         <span className="text-4xl font-bold">{String(timeLeft.minutes).padStart(2, "0")}</span>
//         <span className="text-sm">Minutes</span>
//       </div>

//       <div className="flex flex-col items-center bg-orange-500 text-white rounded-2xl px-6 py-4">
//         <span className="text-4xl font-bold">{String(timeLeft.seconds).padStart(2, "0")}</span>
//         <span className="text-sm">Seconds</span>
//       </div>

//     </div>
//   )
// } 