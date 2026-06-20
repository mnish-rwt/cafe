import React from 'react';

const Menu = React.forwardRef((props, ref) => {
  return (
    <section id="menu" ref={ref}>
      <h2>Our Menu</h2>
      <p>Delicious coffee, pastries, and more. Explore our full range of offerings!</p>
    </section>
  );
});

export default Menu;