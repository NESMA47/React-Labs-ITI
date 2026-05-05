import React from 'react';
import MyButton from './MyButton';

class AboutMe extends React.Component {
    render() {
        return (
            <div className="container my-5 py-5">
                <div className="row text-start">
                    
                    <div className="col-md-4">
                        <h2 className="fw-bold">About Me</h2>
                    </div>

                    <div className="col-md-8">
                        <p className="lead text-secondary mb-4">
                            Hello! I'm Nesma Eid, a passionate Full Stack Developer with experience in building dynamic and responsive web applications. 
                            I enjoy working with modern technologies and continuously learning to enhance my skills. 
                            In my free time, I love exploring new programming languages and contributing to open-source projects.
                        </p>
                        
                        <MyButton btnName="Download Resume" btnColor="dark" />
                    </div>

                </div>
            </div>
        );
    }
}

export default AboutMe;