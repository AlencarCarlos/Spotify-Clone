function scrollToSection() {
    document.getElementById("music").scrollIntoView({ behavior: "smooth" });
  }
  

  function showPreview(card) {
    const videoUrl = card.getAttribute("data-video");
    if (videoUrl) {
      const preview = card.querySelector(".video-preview");
      preview.style.display = "block";
      preview.innerHTML = `<iframe width="100%" height="100%" src="${videoUrl}?autoplay=1&mute=1" frameborder="0" allow="autoplay; encrypted-media"></iframe>`;
    }
  }
  

  function hidePreview(card) {
    const preview = card.querySelector(".video-preview");
    preview.style.display = "none";
    preview.innerHTML = "";
  }
  