import React from 'react';
class SkillBar extends React.Component{
    constructor(props){
        super(props);
        this.state={
            skill: props.skill,
            percentage: props.percentage
        };
    }
    render(){
        
        return(
            <>
             <div className="mb-3 text-start ">
                <h5 className="mb-1 fw-normal">{this.state.skill}</h5>
                <div className="progress" style={{height: '30px',borderRadius: '0px',backgroundColor: '#e9ecef'}}>
                    <div className="progress-bar" role="progressbar" style={{width: `${this.state.percentage}%`,backgroundColor: '#7a7a7a',borderRadius: '0px'}} 
                    aria-valuenow={this.state.percentage} aria-valuemin="0" aria-valuemax="100">{this.state.percentage}%</div>
                </div>
             
             </div>
            </>
        );
    }
}
export default SkillBar;