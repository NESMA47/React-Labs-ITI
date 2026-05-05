import React from 'react';

class PortfolioCard extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            title: props.title,
            bgColor: props.bgColor
        };  
    }
    render() {
        const { title, bgColor } = this.state;
        const cardStyle = {
            backgroundColor: bgColor,
            height: '200px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
            marginBottom: '30px',
            textAlign: 'center',
            textTransform: 'uppercase',
            fontWeight: 'bold',
            letterSpacing: '1px'
        };

        return (
            <div className="col-md-4">
                <div style={cardStyle} className="p-3">
                    <span style={{ borderBottom: '2px solid white', paddingBottom: '5px' }}>
                        {title}
                    </span>
                </div>
            </div>
        );
    }
}
export default PortfolioCard;