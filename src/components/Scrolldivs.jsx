import React, { useState, useEffect } from 'react';

const Scrolldivs = () => {
  const [visibleDivs, setVisibleDivs] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPoints = [100,200 , 400 , 600 , 800]; // Adjust scroll points as needed
      const currentScrollY = window.scrollY;

      // Check each scroll point and determine if the corresponding div should be visible
      const updatedVisibleDivs = scrollPoints.map((scrollPoint, index) => {
        return {
          index,
          isVisible: currentScrollY >= scrollPoint,
        };
      });

      // Update the state to control the rendering of the divs
      setVisibleDivs(updatedVisibleDivs);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const divContent = [
    <div className='sdiv'><h3>Srinivash</h3></div>,
    <div className='sdiv'><h3>Srinivash-1</h3></div>,
    <div className='sdiv'><h3>Srinivash-2</h3></div>,
    <div className='sdiv'><h3>Srinivash-3</h3></div>
  
  ];

  return (
    <div>
      {visibleDivs.map(({ index, isVisible }) => (
        <div key={index}>
          {isVisible && <div className="appear-div">{divContent[index]}</div>}
        </div>
      ))}
      {/* Your other content goes here */}
    </div>
  );
};

export default Scrolldivs;
