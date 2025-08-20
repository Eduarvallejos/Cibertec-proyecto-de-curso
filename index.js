  const links = document.querySelectorAll(".navegacion a");
  const currentUrl = window.location.pathname.split("/").pop(); // solo el nombre del archivo, por ejemplo "contactenos.html"


  links.forEach(link => {
    const linkHref = link.getAttribute("href").startsWith("./")
      ? link.getAttribute("href").split("/").pop() // extrae el nombre del archivo
      : link.getAttribute("href"); // si no es relativo, usa el href directamente
    if (linkHref === currentUrl) {
      link.classList.add("active");
    }
  });