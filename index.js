const workItem = [
  {
    name: "Ominous Storm",
    src: "ominous-storm.webp",
    date: "Jul 27, 2026",
    tag: "All Storm Clouds"
  }, {
    name: "Wavy Front",
    src: "wavy-front.webp",
    date: "Oct 30, 2026",
    tag: "All Storm Clouds"
  }, {
    name: "Floating Block",
    src: "floating-block.webp",
    date: "Oct 10, 2026",
    tag: "All Storm Clouds"
  }, {
    name: "Cloudburst",
    src: "cloudburst.webp",
    date: "June 17, 2026",
    tags: "All Storm Clouds"
  }, {
    name: "Trailing Mothership",
    src: "trailing-mothership.webp",
    date: "Oct 10, 2026",
    tags: "All Storm Clouds"
  }
];

const workItemWrapperCard = document.querySelector(".work-wrapper-for-item");

workItemWrapperCard.innerHTML = workItem.map((w,i) => `
<div class="work-item-main">
<span class="work-item-numbering">#${i+1}</span>
<div class="work-item">
  <img class="work-thumbnail" src="./image/work/${w.src}"/>
  <h3>${w.name}</h3>
  <p><i class="fa fa-calendar"></i>${w.date}</p>
</div></div>`).join("");