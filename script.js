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