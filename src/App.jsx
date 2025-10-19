// import {React,useState} from 'react'
// import { useGSAP } from '@gsap/react';
// import { gsap } from 'gsap';
// import "remixicon/fonts/remixicon.css";
//  function App() {
//   let [showContent,setShowContent]=useState(false);
//   useGSAP(()=>{
//     const tl=gsap.timeline();
//     tl.to(".vi-mask-group",{
//       rotate:10,
//       duration:2,
//       ease:"Power4.easeInOut",
//       transformOrigin:"50% 50%",
//     })
//     .to(".vi-mask-group",{
//       scale:10,
//       duration:2,
//       delay:-1.8,
//       ease:"Expo.easeInOut",
//       transformOrigin:"50% 50%",
//       opacity:0,
//       onUpdate:function(){
//         if(this.progress()>=.9)
//         {
//           document.querySelector(".svg").remove();
//           setShowContent(true);
//           this.kill();
//         }
//       }
//     })
//   });
//   useGSAP(() => {
//     if (!showContent) return;

//     gsap.to(".main", {
//       scale: 1,
//       rotate: 0,
//       duration: 2,
//       delay: "-1",
//       ease: "Expo.easeInOut",
//     });

//     gsap.to(".sky", {
//       scale: 1.1,
//       rotate: 0,
//       duration: 2,
//       delay: "-.8",
//       ease: "Expo.easeInOut",
//     });

//     gsap.to(".bg", {
//       scale: 1.1,
//       rotate: 0,
//       duration: 2,
//       delay: "-.8",
//       ease: "Expo.easeInOut",
//     });

//     gsap.to(".character", {
//       scale: 1.4,
//       x: "-50%",
//       bottom: "-25%",
//       rotate: 0,
//       duration: 2,
//       delay: "-.8",
//       ease: "Expo.easeInOut",
//     });

//     gsap.to(".text", {
//       scale: 1,
//       rotate: 0,
//       duration: 2,
//       delay: "-.8",
//       ease: "Expo.easeInOut",
//     });

//     const main = document.querySelector(".main");

//     main?.addEventListener("mousemove", function (e) {
//       const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
//       gsap.to(".main .text", {
//         x: `${xMove * 0.4}%`,
//       });
//       gsap.to(".sky", {
//         x: xMove,
//       });
//       gsap.to(".bg", {
//         x: xMove * 1.7,
//       });
//     });
//   }, [showContent]);



//   return (
//     <>
//     <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
//         <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
//           <defs>
//             <mask id="viMask">
//               <rect width="100%" height="100%" fill="black" />
//               <g className="vi-mask-group">
//                 <text
//                   x="50%"
//                   y="50%"
//                   fontSize="250"
//                   textAnchor="middle"
//                   fill="white"
//                   dominantBaseline="middle"
//                   fontFamily="Arial Black"
//                 >
//                   VI
//                 </text>
//               </g>
//             </mask>
//           </defs>
//           <image
//             href="./bg.png"
//             width="100%"
//             height="100%"
//             preserveAspectRatio="xMidYMid slice"
//             mask="url(#viMask)"
//           />
//         </svg>
//       </div>
//     {showContent && <div className="main w-full rotate-[-10deg] scale-[1.7]">
//       <div className="landing w-full h-screen bg-black overflow-hidden relative">
//          <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10">
//               <div className="logo flex gap-7">
//                 <div className="lines flex flex-col gap-[5px]">
//                   <div className="line w-15 h-2 bg-white"></div>
//                   <div className="line w-8 h-2 bg-white"></div>
//                   <div className="line w-5 h-2 bg-white"></div>
//                 </div>
//                 <h3 className="text-4xl -mt-[8px] leading-none text-white">
//                   Rockstar
//                 </h3>
//               </div>
//             </div>


//         <div className="imagesdiv relative w-full h-screen overflow-hidden">
//           <img className="absolute sky scale-[1.5] rotate-[-15deg] top-0 left-0 w-full h-full  object-cover" src="./sky.png"/>
//           <img className="absolute bg scale-[1.8] rotate-[-3deg]  top-0 left-0 w-full h-full  object-cover" src="./bg.png" />
//                         <div className="text text-white flex flex-col gap-3 absolute top-20 left-1/2 -translate-x-1/2 scale-[1.4] rotate-[-10deg]">
//                 <h1 className="text-[12rem] leading-none -ml-40">grand</h1>
//                 <h1 className="text-[12rem] leading-none ml-20">theft</h1>
//                 <h1 className="text-[12rem] leading-none -ml-40">auto</h1>
//               </div>
//           <img className="absolute character top-[30%] left-1/2 -translate-x-1/2 scale-[1] rotate-[-20deg]  h-full" src="./girlbg.png" />

//         </div>
//       <div className="btmbar text-white absolute bottom-0 w-full py-15 px-10 bg-gradient-to-t from-black to-transparent"> 
//       <div className="flex gap-4 items-center">
//         <i className="text-4xl ri-arrow-down-line"></i>
//         <h3 className="text-xl font-[Helvetica_Now_Display]">Scroll Down</h3>

//       </div>
//       <img
//                 className="absolute h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
//                 src="./ps5.png"
//                 alt=""
//               />
//       </div>
//       </div>

//        <div className="w-full h-screen flex items-center justify-center bg-black overflow-hidden">
//             <div className="cntnr flex text-white w-full h-[80%] ">
//               <div className="limg relative w-1/2 h-full">
//                 <img
//                   className="absolute scale-[1.3] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
//                   src="./imag.png"
//                   alt=""
//                 />
//               </div>
//               <div className="rg w-[30%] py-30">
//                 <h1 className="text-8xl">Still Running,</h1>
//                 <h1 className="text-8xl">Not Hunting</h1>
//                 <p className="mt-10 text-xl font-[Helvetica_Now_Display]">
//                   Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                   Distinctio possimus, asperiores nam, omnis inventore nesciunt
//                   a architecto eveniet saepe, ducimus necessitatibus at
//                   voluptate.
//                 </p>
//                 <p className="mt-3 text-xl font-[Helvetica_Now_Display]">
//                   Lorem ipsum dolor sit amet consectetur adipisicing elit. At
//                   eius illum fugit eligendi nesciunt quia similique velit
//                   excepturi soluta tenetur illo repellat consectetur laborum
//                   eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
//                   autem sapiente.
//                 </p>
//                 <p className="mt-10 text-xl font-[Helvetica_Now_Display]">
//                   Lorem ipsum dolor sit amet consectetur adipisicing elit. At
//                   eius illum fugit eligendi nesciunt quia similique velit
//                   excepturi soluta tenetur illo repellat consectetur laborum
//                   eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
//                   autem sapiente.
//                 </p>
//                 <button className="bg-yellow-500 px-10 py-10 text-black mt-10 text-4xl">
//                   Download Now
//                 </button>
//               </div>
//             </div>
//           </div>


//       </div>}
//     </>
//   )
// }
// export default App;


import {React,useState} from 'react'
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import "remixicon/fonts/remixicon.css";

function App() {
  let [showContent,setShowContent]=useState(false);
  
  useGSAP(()=>{
    const tl=gsap.timeline();
    tl.to(".vi-mask-group",{
      rotate:10,
      duration:2,
      ease:"Power4.easeInOut",
      transformOrigin:"50% 50%",
    })
    .to(".vi-mask-group",{
      scale:10,
      duration:2,
      delay:-1.8,
      ease:"Expo.easeInOut",
      transformOrigin:"50% 50%",
      opacity:0,
      onUpdate:function(){
        if(this.progress()>=.9)
        {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      }
    })
  });
  
  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });

    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".character", {
      scale: 1.4,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    const main = document.querySelector(".main");

    main?.addEventListener("mousemove", function (e) {
      if (window.innerWidth < 768) return;
      
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", {
        x: `${xMove * 0.4}%`,
      });
      gsap.to(".sky", {
        x: xMove,
      });
      gsap.to(".bg", {
        x: xMove * 1.7,
      });
    });
  }, [showContent]);

  return (
    <>
    <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 350 350" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="230"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>
    {showContent && <div className="main w-full rotate-[-10deg] scale-[1.7] md:rotate-[-10deg] md:scale-[1.7]">
      <div className="landing w-full min-h-screen bg-black overflow-hidden relative">
         <div className="navbar absolute top-0 left-0 z-[10] w-full py-4 px-4 sm:py-6 sm:px-6 md:py-10 md:px-10">
              <div className="logo flex gap-3 sm:gap-5 md:gap-7">
                <div className="lines flex flex-col gap-[3px] sm:gap-[4px] md:gap-[5px]">
                  <div className="line w-8 sm:w-12 md:w-15 h-1 sm:h-1.5 md:h-2 bg-white"></div>
                  <div className="line w-5 sm:w-6 md:w-8 h-1 sm:h-1.5 md:h-2 bg-white"></div>
                  <div className="line w-3 sm:w-4 md:w-5 h-1 sm:h-1.5 md:h-2 bg-white"></div>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl -mt-[4px] sm:-mt-[6px] md:-mt-[8px] leading-none text-white">
                  Rockstar
                </h3>
              </div>
            </div>

        <div className="imagesdiv relative w-full h-screen overflow-hidden">
          <img className="absolute sky scale-[1.5] rotate-[-15deg] top-0 left-0 w-full h-full object-cover" src="./sky.png" alt="Sky"/>
          <img className="absolute bg scale-[1.8] rotate-[-3deg] top-0 left-0 w-full h-full object-cover" src="./bg.png" alt="Background"/>
          
          <div className="text text-white flex flex-col gap-1 sm:gap-2 md:gap-3 absolute top-12 sm:top-16 md:top-20 left-1/2 -translate-x-1/2 scale-[1.4] rotate-[-10deg]">
            <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[12rem] leading-none -ml-10 sm:-ml-20 md:-ml-40">grand</h1>
            <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[12rem] leading-none ml-5 sm:ml-10 md:ml-20">theft</h1>
            <h1 className="text-[4rem] sm:text-[6rem] md:text-[8rem] lg:text-[12rem] leading-none -ml-10 sm:-ml-20 md:-ml-40">auto</h1>
          </div>
          
          <img className="absolute character top-[30%] left-1/2 -translate-x-1/2 scale-[1] rotate-[-20deg] h-full" src="./girlbg.png" alt="Character"/>
        </div>
        
        <div className="btmbar text-white absolute bottom-0 w-full py-6 px-4 sm:py-10 sm:px-6 md:py-15 md:px-10 bg-gradient-to-t from-black to-transparent"> 
          <div className="flex gap-2 sm:gap-3 md:gap-4 items-center">
            <i className="text-2xl sm:text-3xl md:text-4xl ri-arrow-down-line"></i>
            <h3 className="text-base sm:text-lg md:text-xl font-[Helvetica_Now_Display]">Scroll Down</h3>
          </div>
          <img
            className="absolute h-[35px] sm:h-[45px] md:h-[55px] top-1/2 right-4 sm:right-auto sm:left-1/2 -translate-y-1/2 sm:-translate-x-1/2"
            src="./ps5.png"
            alt="PS5"
          />
        </div>
      </div>

      <div className="w-full min-h-screen flex items-center justify-center bg-black overflow-hidden py-10 md:py-0">
        <div className="cntnr flex flex-col lg:flex-row text-white w-full h-auto lg:h-[80%] px-4 sm:px-6 md:px-10">
          <div className="limg relative w-full lg:w-1/2 h-[300px] sm:h-[400px] md:h-[500px] lg:h-full mb-8 lg:mb-0 flex items-center justify-center">
            <img
              className="max-w-full max-h-full object-contain scale-90 lg:scale-[1.3]"
              src="./imag.png"
              alt="Game Image"
            />
          </div>
          
          <div className="rg w-full lg:w-[40%] xl:w-[30%] py-6 sm:py-10 md:py-20 lg:py-30">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">Still Running,</h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight">Not Hunting</h1>
            
            <p className="mt-6 sm:mt-8 md:mt-10 text-sm sm:text-base md:text-lg lg:text-xl font-[Helvetica_Now_Display]">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Distinctio possimus, asperiores nam, omnis inventore nesciunt
              a architecto eveniet saepe, ducimus necessitatibus at
              voluptate.
            </p>
            
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg lg:text-xl font-[Helvetica_Now_Display]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. At
              eius illum fugit eligendi nesciunt quia similique velit
              excepturi soluta tenetur illo repellat consectetur laborum
              eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
              autem sapiente.
            </p>
            
            <p className="mt-6 sm:mt-8 md:mt-10 text-sm sm:text-base md:text-lg lg:text-xl font-[Helvetica_Now_Display]">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. At
              eius illum fugit eligendi nesciunt quia similique velit
              excepturi soluta tenetur illo repellat consectetur laborum
              eveniet eaque, dicta, hic quisquam? Ex cupiditate ipsa nostrum
              autem sapiente.
            </p>
            
            <button className="bg-yellow-500 px-6 sm:px-8 md:px-10 py-4 sm:py-6 md:py-8 lg:py-10 text-black mt-6 sm:mt-8 md:mt-10 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold hover:bg-yellow-400 transition-colors">
              Download Now
            </button>
          </div>
        </div>
      </div>
    </div>}
    </>
  )
}

export default App;