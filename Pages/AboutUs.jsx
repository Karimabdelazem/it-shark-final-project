import './About.css';

export default function AboutUsPage() {
  return (
    <div className="about-us">
      <div className="about-container">
        <h1 className="about-title">About Us</h1>

        <section className="about-section">
          <h2>Who I Am</h2>
          <p>
            I am <strong>Kareem Abdelazem</strong>, a student at MSA University. 
            I started building this app as my final project for IT Sharks Academy — 
            the academy that helped me a lot, developed my skills, and prepared me 
            to work as a front-end developer anywhere. I am proud of what I have achieved.
          </p>
        </section>

        <section className="about-section">
          <h2>What I Do</h2>
          <p>
            I am a front-end developer with a passion for creating interactive and 
            user-friendly web applications. I have experience in technologies like 
            React, JavaScript, and CSS. My goal is to build responsive and accessible 
            websites that provide a great user experience.
          </p>
        </section>
      </div>
    </div>
  );
}
