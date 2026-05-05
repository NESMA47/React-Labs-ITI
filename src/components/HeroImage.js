
import React from 'react';
class HeroImage extends React.Component {
  render() {
    const imageStyle = {
      backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("/portfolio.avif")`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '80vh',
      width: '100%',
      position: 'absolute', 
      top: 0,
      left: 0,
      zIndex: -1
    };

    return <div style={imageStyle}></div>;
  }
}

export default HeroImage;