import React, { useEffect } from 'react';
import careerBg from '../assets/images/career-bg.jpg';
import Newsletter from '../components/home/Newsletter';

const Career = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="career-page">
            {/* Banner Section */}
            <div className="career-banner" style={{ backgroundImage: `url(${careerBg})` }}>
                <div className="container">
                    <h1 className="career-title">Join Our Team</h1>
                </div>
            </div>

            {/* Job Description Section */}
            <section className="section career-content-section">
                <div className="container">
                    <h2 className="career-section-title">Join Our Team</h2>
                    <p className="career-subtitle">Job Description:</p>

                    <div className="table-responsive">
                        <table className="career-table">
                            <tbody>
                                <tr>
                                    <td className="label-col">Job Title</td>
                                    <td>Project Manager/Project In-charge/ Project Engineer/ Executive</td>
                                </tr>
                                <tr>
                                    <td className="label-col">Qualification</td>
                                    <td>Engineering Degree/ Diploma/Any Degree</td>
                                </tr>
                                <tr>
                                    <td className="label-col">Experience</td>
                                    <td>2 to 15 years in handling EPC/Engineering/ Mechanical/Construction industries</td>
                                </tr>
                                <tr>
                                    <td className="label-col">Software Knowledge</td>
                                    <td>MS-Office</td>
                                </tr>
                                <tr>
                                    <td className="label-col">Salary</td>
                                    <td>No constraint for right candidate</td>
                                </tr>
                                <tr>
                                    <td className="label-col">No. of vacancies</td>
                                    <td>5 Nos</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="responsibilities-section">
                        <p className="career-subtitle" style={{ marginTop: '40px' }}>Key Responsibilities:</p>
                        <ul className="responsibilities-list">
                            <li>Independently Handling the complete project</li>
                            <li>Responsible for Project cash-flow</li>
                            <li>Handling of Customers/Vendors/ sub-contractors/any statutory / government official & Local bodies.</li>
                            <li>Ensuring the on time completion of agreed Project time schedule Target within budget</li>
                            <li>Reporting Timely & 100 % authenticated information to Management related to projects</li>
                            <li>Active participation in Management/customer/vendor meeting</li>
                            <li>Managing the team members & Ensure timely support of necessary machineries/materials & Consumables / Manpower’s/ sub-Contractors / Required funds from management to meet the Project Requirements</li>
                            <li>Internal co-ordination for Timely Completion of Project</li>
                            <li>Ensuring on time receipt of required material at project site according to the plan</li>
                            <li>Understanding the customer requirement Exactly</li>
                            <li>Communicating the Customer / Management Feedback to within department</li>
                            <li>Controlling & Monitoring Internal team members within the Budget</li>
                            <li>Obtaining project completion certificates from customer/End users</li>
                            <li>Project closure with customer/vendor /subcontractors</li>
                            <li>Ensuring on time submission of all necessary documents/drawings to customer/ end -user/vendors/sub-contractors.</li>
                            <li>Strictly follow the Drawing’s/standards/Codes</li>
                            <li>Training the team members</li>
                            <li>Team Management.</li>
                        </ul>
                    </div>

                    <div className="skills-section">
                        <p className="career-subtitle" style={{ marginTop: '40px' }}>Essential skills :</p>
                        <ul className="responsibilities-list">
                            <li>Communication: Excellent verbal and written communication skills are essential to work closely with team members and managers, and effectively manage problems as they occur.</li>
                            <li>Leadership: self-driven / Self-motivated/ result oriented professional . As the primary point of contact for team members, you must be able to provide guidance, feedback, and encouragement for achieving goals.</li>
                            <li>Organization and time management: Managing the daily activities and needs of an entire team requires an excellent ability to multitask and effectively manage your time.</li>
                            <li>Computers and data entry: Budgets and other important documents for companies are usually created on computers and sometimes maintained in databases.</li>
                            <li>Problem-solving: Although project managers may step in to handle significant problems, you should be prepared to work through and resolve minor issues without assistance.</li>
                            <li>Positive attitude: Generally, a positive outlook makes it easier to handle the stress of unexpected challenges and also helps the entire team stay positive and motivated.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <Newsletter />
        </div>
    );
};

export default Career;
