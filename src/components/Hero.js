import React, { Component } from 'react';
import HeroImage from './HeroImage';
import MyButton from './MyButton';
class Hero extends Component {
  render() {
    
    return (

      <div className=" text-white p-5 text-center shadow-lg" style={{height: '600px', position: 'relative', overflow: 'hidden'}}>
      <HeroImage />
      <h1 className="display-4 fw-bold">Nesma Eid</h1>
      <p>Full Stack Developer</p>
<MyButton btnName="CONTACT ME" btnColor="outline-light" />      </div>
    );
  }
}

export default Hero;