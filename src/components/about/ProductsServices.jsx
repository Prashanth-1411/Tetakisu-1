import React from 'react';

const productsData = [
    {
        title: "EPC DIVISION",
        items: [
            "Engineering, Procurement, Construction (EPC) - (Mechanical, Civil, Electrical, I&C)",
            "PEB constructions",
            "Piping & pipeline Insulations",
            "Structural Works",
            "ETP,STP,WTP Construction",
            "Warehouse Construction",
            "Solar Panel Works",
            "Fabric storage tanks",
            "Power plant components",
            "E & I works",
            "HVAC system",
            "Fire Alarm System",
            "LT Panels",
            "DC/AC Variable Speed Drive Panels",
            "PLC, HMI Based Control Systems",
            "SCADA Systems",
            "Retrofitting/Upgradation of old systems",
            "Commissioning Services",
            "Troubleshooting/Maintenance Services",
            "Software Development",
            "DBR (Design Basis Report) / Concept design / Basic Design",
            "Design Analysis, Cost Optimization",
            "Detailed Engineering",
            "Layout, P&IDs",
            "Preparation of RFQ(Request for Quote) / Bidder list"
        ]
    },
    {
        title: "STORAGE & WAREHOUSE MANAGEMENT SYSTEM",
        items: [
            "Warehouse, Packaging & Logistics Cost & Process Optimization & Automation",
            "Value Chain design",
            "Inplant Layout and Material Handling",
            "IT enabled business process solutions",
            "Business Sustainability Assessment",
            "Real time Dash Boards of Key Performance Indicator (KPIs)",
            "All kind of racking system including pallet racks, HD racks, multi-tier racks, Drive-in racks, Mezzanine Racks, FIFO rack",
            "Cold Storage Systems",
            "Almirah",
            "Platforms",
            "Mezzanine floors",
            "Decking panels & Catwalks"
        ]
    },
    {
        title: "MATERIAL HANDLING & INDUSTRIAL PACKAGING",
        items: [
            "Trolleys, Pallets & Stillage Containers",
            "Complete kitchen / canteen equipments",
            "Customized Requirements",
            "Dock leveler, scissor lifts / goods lifts",
            "All types of Lifting Systems",
            "All Type of packaging Material",
            "Metal, Plastic, Cloth, Vaccum forming, Honeycomb",
            "Plastic packaging Material Stretch Films, Bubble Pouches, LDPE Bags, HDPE Bags",
            "Returnable/Reusable/Secondary/ Contract Packaging solutions",
            "ESR - Expendable Steel Racks",
            "One Time Steel Packaging",
            "Standard & Customized Bins & crates with partition",
            "Design Optimization"
        ]
    },
    {
        title: "EXPORTS",
        items: [
            "All kind of racking accessories including Tear drop profiles",
            "Machining parts",
            "Pressing components",
            "Specialized components"
        ]
    },
    {
        title: "DOMAINS",
        items: [
            "Engineering construction",
            "Infra Industries",
            "Chemical Industries",
            "Oil & Gas",
            "Power industries",
            "Warehouse construction",
            "Logistics & Supply chain",
            "FMCG & E-Commerce",
            "Food & Pharma",
            "Automobile Auto ancillary",
            "Aviation",
            "Electronics",
            "Tanks",
            "Solar works",
            "MEP works",
            "Navy sector",
            "Electricals"
        ]
    }
];

const ProductsServices = () => {
    return (
        <div className="products-services-section">
            <div className="container">
                <div className="section-header-center">
                    <h2 className="section-title-large">
                        <span className="text-dark">PRODUCTS AND</span> <span className="text-red">SERVICES</span>
                    </h2>
                </div>

                <div className="products-grid">
                    {/* Column 1: EPC */}
                    <div className="product-card">
                        <h3 className="product-card-title">{productsData[0].title}</h3>
                        <div className="product-divider">/</div>
                        <ul className="product-list">
                            {productsData[0].items.map((item, idx) => (
                                <li key={idx}><i className='bx bx-check'></i> {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Storage */}
                    <div className="product-card">
                        <h3 className="product-card-title">{productsData[1].title}</h3>
                        <div className="product-divider">/</div>
                        <ul className="product-list">
                            {productsData[1].items.map((item, idx) => (
                                <li key={idx}><i className='bx bx-check'></i> {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Material Handling */}
                    <div className="product-card">
                        <h3 className="product-card-title">{productsData[2].title}</h3>
                        <div className="product-divider">/</div>
                        <ul className="product-list">
                            {productsData[2].items.map((item, idx) => (
                                <li key={idx}><i className='bx bx-check'></i> {item}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Exports & Domains */}
                    <div className="product-column">
                        <div className="product-card">
                            <h3 className="product-card-title">{productsData[3].title}</h3>
                            <div className="product-divider">/</div>
                            <ul className="product-list">
                                {productsData[3].items.map((item, idx) => (
                                    <li key={idx}><i className='bx bx-check'></i> {item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="product-card" style={{ marginTop: '30px' }}>
                            <h3 className="product-card-title">{productsData[4].title}</h3>
                            <div className="product-divider">/</div>
                            <ul className="product-list">
                                {productsData[4].items.map((item, idx) => (
                                    <li key={idx}><i className='bx bx-check'></i> {item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsServices;
