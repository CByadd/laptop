
import { useEffect, useState } from 'react';

import GlassNavbar from './components/Navbar';
import { useInView } from 'react-intersection-observer';
import { motion, useAnimation } from 'framer-motion';



function App() {

  

  const [ref, inView] = useInView({
    triggerOnce: true,
  });
  const [delayedAnimation, setDelayedAnimation] = useState(false);

  useEffect(() => {
    if (inView) {
      // Trigger animation after 2 seconds (adjust as needed)
      const timeoutId = setTimeout(() => {
        setDelayedAnimation(true);
      }, 800);

      // Clean up the timeout to avoid memory leaks
      return () => clearTimeout(timeoutId);
    }
  }, [inView]);

  
  const controls = useAnimation();
  const [isAnimated, setAnimated] = useState(false);

  if (inView && !isAnimated) {
    controls.start({
      opacity: 1,
      x: 0,
      transition: { duration: 2, type: 'spring' },
      onComplete: () => setAnimated(true),
    });
  }
  
  const [scrolled, setScrolled] = useState(1);


  useEffect(() => {
    window.addEventListener("scroll", scrollProgress);
    return () => window.removeEventListener("scroll",scrollProgress);

  },[])

  const scrollProgress = () => {
    const scrollpx = document.documentElement.scrollTop;
    const winHeigthPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const scrollLen = Math.ceil(scrollpx/winHeigthPx * 100/0.55)

    setScrolled(scrollLen)
  }

  

  return (
    <div className="App flex flex-col ">
      <header className="App-header">
    <img src={`./Images/${scrolled.toString().padStart(4, '0')}.gif`} className='sdi'/>
      </header>
      <GlassNavbar/>

      <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 5 }}>
      <h3 className='b sdiv absolute top-[35%] left-[30%] '>
    Let us indrotudce the new Beast
     </h3>

    </motion.div>
    <motion.div
       ref={ref}
       initial={{  opacity: 0 }}
       animate={delayedAnimation ? { opacity: 1 } : {}}
       transition={{ type: 'spring', duration: 3}}>
   <h3 className=' sdiv top-[145%] left-[70%]'>
    It is designed furustic and well engeeringerd
     </h3>
    </motion.div>
    <motion.div
       ref={ref}
       initial={{  opacity: 0 }}
       animate={delayedAnimation ? { opacity: 1 } : {}}
       transition={{ type: 'spring', duration: 3}}>
    <h3 className=' sdiv top-[235%] left-[10%]'>
    With Ultasoft Membrane keyboard that sits above <br></br> the BEAST
     </h3>
    </motion.div>
    <motion.div
       ref={ref}
       initial={{  opacity: 0 }}
       animate={delayedAnimation * 1.2 ? { opacity: 1 } : {}}
       transition={{ type: 'spring', duration: 3}}>
   <h3 className=' sdiv top-[285%] left-[60%]'>
    With HIgh Advance liquid retina Amoled super ltpo 4.0<br></br> HIgh refresh rate Display With peak brigthness of 1500 nits
     </h3>
    </motion.div>
    <motion.div
      ref={ref}
      style={{ opacity: 0, x: -50 }}
      animate={controls}>
 <h3 className=' a sdiv top-[335%]  left-[30%]'>
   <p className='g'> Get yours Beast Cuztomized </p> Available IN all Top eCommerce  </h3>
     
    </motion.div>
  
    
     
     
     
    </div>
  );
}

export default App;
