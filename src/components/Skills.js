import React from 'react';
import SkillBar from './SkillBar';

class Skills extends React.Component {
    render() {
      

        return (

            < div style={{backgroundColor: '#343a40',color: 'white',padding: '60px 0'}} >

                <div className="container my-5 py-5" >
                        <h2 className="display-4 fw-bold">Skills</h2>
                        <p className="px-md-5 mt-3 text-light">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
                            incididunt ut labore et dolore magna aliqua.
                        </p>

                    <div className="row mt-5">
                        <div className="col-md-6 d-flex flex-column align-items-center justify-content-center border-end border-secondary">
                            <h3 className="mb-4 text-uppercase border-bottom pb-2" style={{width: 'fit-content'}}>My Focus</h3>
                            <ul className="list-unstyled text-center h5">
                                <li className="mb-2">UI/UX Design</li>
                                <li className="mb-2">Responsive Design</li>
                                <li className="mb-2">Web Design</li>
                                <li className="mb-2">Mobile App Design</li>
                            </ul>
                        </div>

                        <div className="col-md-6 px-4">
                            <SkillBar skill="HTML" percentage={95} />
                            <SkillBar skill="CSS" percentage={90} />
                            <SkillBar skill="JavaScript" percentage={80} />
                            <SkillBar skill="React" percentage={75} />
                            <SkillBar skill="Photoshop" percentage={90} />
                            <SkillBar skill="Adobe XD" percentage={85} />
                            <SkillBar skill="Node.js" percentage={70} />
                            <SkillBar skill="WordPress" percentage={65} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Skills;