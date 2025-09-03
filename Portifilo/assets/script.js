  document.addEventListener('DOMContentLoaded', () => {
    // Select elements using classes
    const h1 = document.querySelector('.main-title');
    const p = document.querySelector('.subtitle');

    // Define color arrays for each element
    const h1Colors = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#33FFF5'];
    const pColors = [ '#555555','FFFFFF', '#FFFF000', '#008080', '#808000','#33FF57','#F333FF',  '#3357FF',  '#33FFF5'];

    let h1ColorIndex = 0;
    let pColorIndex = 0;

    // Function to change colors periodically
    setInterval(() => {
      // Change h1 color
      h1.style.color = h1Colors[h1ColorIndex];
      h1ColorIndex = (h1ColorIndex + 1) % h1Colors.length;

      // Change p color
      p.style.color = pColors[pColorIndex];
      pColorIndex = (pColorIndex + 1) % pColors.length;
    }, 2000); // change every 2 seconds

    // Background slideshow code
    const backgroundsContainer = document.querySelector('.background-slideshow');

    const images = [
      'assets/images/bg1.jpg',
      'assets/images/bg2.jpg',
      'assets/images/bg3.jpg'
    ];

    const bgDivs = [];

    // Create divs for each background image
    images.forEach((img, index) => {
      const div = document.createElement('div');
      div.style.backgroundImage = `url('${img}')`;
      if (index === 0) div.classList.add('active');
      backgroundsContainer.appendChild(div);
      bgDivs.push(div);
    });

    let currentBgIndex = 0;

    // Function to change background
    function changeBackground() {
      bgDivs[currentBgIndex].classList.remove('active');
      currentBgIndex = (currentBgIndex + 1) % bgDivs.length;
      bgDivs[currentBgIndex].classList.add('active');
    }

    // Change background every 5 seconds
    setInterval(changeBackground, 5000);
  });