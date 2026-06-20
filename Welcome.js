import React from 'react';

const Welcome = React.forwardRef((props, ref) => {
  return (
    <section id="welcome" ref={ref}>
      <h2>Your one-stop destination for casual hangouts, authentic flavors, and good vibes.</h2>
      <p>Serving the best coffee and homemade pastries since 2024.</p>
      <img 
        src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAGhlPdlEAQC_WLKpZEKEN1JvsAxRR0-cXKV6DQ79gQfcTPflEj5bXirKPTZW9GwxjbwYhE7k3Xd2DlS48WC5EyV0OYhj7xGN6QITG9fqquAia0BtpN1MPRzHKNyxGTcQBcrgNM=s1360-w1360-h1020-rw" 
        alt="The front of the Sunny Cafe" 
      />
    </section>
  );
});

export default Welcome;