import React from 'react';

const Specials = React.forwardRef((props, ref) => {
  return (
    <section id="specials" ref={ref}>
      <h3>This Week's Specials</h3>
      <p>Come try our new seasonal Pumpkin Spice Latte!</p>
    </section>
  );
});

export default Specials;