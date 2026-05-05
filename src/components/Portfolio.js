import React from 'react';
import PortfolioCard from './PortfolioCard';

class Portfolio extends React.Component {
    render() {
        return (
            <section className="container my-5 py-5 text-start">
                <h2 className="display-4 fw-bold mb-5">Portfolio</h2>
                
                <div className="row">
                    <PortfolioCard title="Web Design" bgColor="#a3a099" />
                    <PortfolioCard title="Mobile Design" bgColor="#424242" />
                    <PortfolioCard title="Logo Design" bgColor="#a3a099" />
                    
                    <PortfolioCard title="Web Application Development" bgColor="#424242" />
                    <PortfolioCard title="Mobile Application Development" bgColor="#a3a099" />
                    <PortfolioCard title="PWA Development" bgColor="#424242" />
                </div>
            </section>
        );
    }
}
export default Portfolio;