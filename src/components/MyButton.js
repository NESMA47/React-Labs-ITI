import React from 'react';
class MyButton extends React.Component {
   constructor(props) {
        super();
    }
    render(){
        return(<>
        <button className={`btn btn-${this.props.btnColor}`}>{this.props.btnName}</button>
        </>);
    }
}
export default MyButton;