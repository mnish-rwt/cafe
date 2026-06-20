import React from 'react';

const About = React.forwardRef((props, ref) => {
  return (
    <section id="about" className="about-us" ref={ref}>
      <div className="about-container">
        <div className="about-header">
          <p className="sub-title">The Heart Behind Sunny Cafe</p>
          <h2>Where Exceptional Flavors Meet Cozy Comfort.</h2>
        </div>

        <div className="about-content">
          <p>
            Founded in September 2023, <strong>Sunny Cafe</strong> was born out of a simple, passionate vision:
            to create a welcoming sanctuary for Agra locals to slow down, connect, and indulge in genuinely
            authentic flavors. We realized that a great meal isn't just about what’s on the plate—it’s about
            the feeling you take home with you.
          </p>
          <p>
            We don't believe in cutting corners. From our hand-pressed, perfectly seasoned juicy burgers and
            artisanal pizzas to the comforting, nostalgic steam of a classic cup of fresh chai, every single
            item on our menu is crafted with local, fresh ingredients and a strict focus on taste. Whether
            you are stopping by for a mid-day crispy French fry craving, a refreshing mocktail to beat the heat,
            or a rich, creamy milkshake after hours, we treat every dish like an art piece.
          </p>
        </div>

        <div className="about-experience">
          <h3>The Experience</h3>
          <p>
            Beyond the food, Sunny Cafe is an experience tailored for your peace of mind. We have meticulously
            designed our space to offer a <strong>warm and cozy ambience</strong>, complete with
            <strong>soft, soothing music</strong> and <strong>beautifully curated lighting</strong> that
            makes it the perfect backdrop for romantic dates, casual family dinners, or late-night brainstorm sessions.
          </p>
          <p>
            But what truly makes us "Sunny" is our people. Our team is dedicated to hospitality that feels like
            family—always attentive, incredibly polite, and ready to welcome you with a smile.
          </p>
        </div>

        <div className="about-highlights">
          <div className="highlight-item">
            <h4>Premium Quality, Budget Friendly</h4>
            <p>Enjoy a complete, satisfying dining experience at an accessible price range of ₹200–400 per person.</p>
          </div>
          <div className="highlight-item">
            <h4>Midnight Cravings Sorted</h4>
            <p>We are here for your late-night food runs, staying open daily until 12:00 AM.</p>
          </div>
          <div className="highlight-item">
            <h4>A Taste of Agra’s Best</h4>
            <p>Located conveniently at Rama Complex on Maruti City Road, we are proud to be your neighborhood's favorite destination.</p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default About;