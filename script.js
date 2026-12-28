
 
 const github = document.getElementById("githubLogo");

  github.addEventListener("click", () => {
    github.classList.toggle('clicked');
    window.location.href = "https://github.com/DilmiWickramanayake";
  });
  github.addEventListener("mouseenter", () => {
    github.style.filter = "brightness(0) invert(0)";
  });

  github.addEventListener("mouseleave", () => {
    github.style.filter = "brightness(0) invert(1)";
});

const linkedin = document.getElementById("linkedinLogo");

linkedin.addEventListener("click", () => {
    linkedin.classList.toggle('clicked');
    window.location.href = "https://www.linkedin.com/in/dilmi-wickramanayake-b2a9882a8/";

})

 linkedin.addEventListener("mouseenter", () => {
    linkedin.style.filter = "brightness(1) invert(0)";
  });

  linkedin.addEventListener("mouseleave", () => {
    linkedin.style.filter = "brightness(1) invert(2)";
});


const timeline = document.getElementById("timelineLogo");

timeline.addEventListener("click", () => {
  timeline.classList.toggle('clicked');
    window.location.href = "";
})

 timeline.addEventListener("mouseenter", () => {
    timeline.style.filter = "brightness(1) invert(0)";
  });

  timeline.addEventListener("mouseleave", () => {
    timeline.style.filter = "brightness(1) invert(2)";
});

const projects = document.getElementById("projects");

projects.addEventListener("click", () => {
    window.location.href = "";
})

 projects.addEventListener("mouseenter", () => {
    projects.style.color = "black";
  });

  projects.addEventListener("mouseleave", () => {
    projects.style.color = "white";
});

const resume = document.getElementById("resume");

resume.addEventListener("click", () => {
    window.location.href = "";
})

 resume.addEventListener("mouseenter", () => {
    resume.style.color = "black";
  });

  resume.addEventListener("mouseleave", () => {
    resume.style.color = "white";
});

const imageCard = document.getElementById("imageCard");
const profileImage = document.getElementById("profileImage");

let isOriginal = true;
imageCard.addEventListener("click", () => {
  if(isOriginal){
    profileImage.src = "images/linkedinpfp2.jpg";
  }
  else{
    profileImage.src = "images/linkedinpfp.jpg";
  }
  isOriginal = !isOriginal;
  
  imageCard.classList.toggle('clicked');
  
})


  const canvas = document.getElementById('network-bg');
  const ctx = canvas.getContext('2d');

  let width, height, nodes;
  const NODE_COUNT = 400;       
  const MAX_DISTANCE = 150;    
  const SPEED = 0.6;            
  const COLOR = '65, 105, 225'; 

  const mouse = { x: null, y: null, radius: 180 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    nodes = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * SPEED,
        vy: (Math.random() - 0.5) * SPEED,
        radius: Math.random() * 2 + 1.5
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];

      node.x += node.vx;
      node.y += node.vy;
      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${COLOR}, 0.8)`;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dx = node.x - other.x;
        const dy = node.y - other.y;
        const dist = Math.hypot(dx, dy);

        if (dist < MAX_DISTANCE) {
          const opacity = 1 - dist / MAX_DISTANCE;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(${COLOR}, ${opacity * 0.45})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        const dx = node.x - mouse.x;
        const dy = node.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < mouse.radius) {
          const opacity = 1 - dist / mouse.radius;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${COLOR}, ${opacity * 0.7})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', init);
  init();
  animate();