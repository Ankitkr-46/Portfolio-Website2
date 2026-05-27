import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Chatbot Developer</h4>
                <h5>Ranchi</h5>
              </div>
              <h3>PRESENT</h3>
            </div>
            <p>
              Building and selling AI chatbot solutions to local businesses across Ranchi. Handling end-to-end — from prospecting and sales to setup, training, and ongoing support. Targeting gyms, restaurants, salons, and retail shops.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Tech & Sales Consultant</h4>
                <h5>Independent</h5>
              </div>
              <h3>2024 — 2025</h3>
            </div>
            <p>
              Worked with small businesses on digital setup — WhatsApp Business, social media pages, and basic automation. Built early understanding of local business needs and pain points.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Self-Taught Developer</h4>
                <h5>Foundation</h5>
              </div>
              <h3>EARLIER</h3>
            </div>
            <p>
              Learned chatbot development independently. Built foundational skills in automation, API integration, and business strategy through hands-on projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
