import React from 'react';

const Contact = React.forwardRef((props, ref) => {
  return (
    <section id="contact" ref={ref}>
      <h2>Get In Touch</h2>
      <p>Have questions, feedback, or just want to say hello? We'd love to hear from you.</p>
      <p><strong>Address:</strong> Shop 4, Rama Complex, Maruti City Rd, Kahrai, Agra, Uttar Pradesh 282004</p>
      <p><strong>Phone:</strong> (+91)079020 51157</p>
      <p><strong>Email:</strong> hello@sunnycafe.com</p>
    </section>
  );
});

export default Contact;