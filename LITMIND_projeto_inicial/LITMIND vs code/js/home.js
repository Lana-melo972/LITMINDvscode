const sideMenu = document.getElementById("sideMenu");

document.getElementById("menuBtn").addEventListener("click", () => {
  sideMenu.classList.add("open");
});

document.getElementById("closeMenu").addEventListener("click", () => {
  sideMenu.classList.remove("open");
});

document.getElementById("searchInput").addEventListener("input", function() {
  const search = this.value.toLowerCase();

  document.querySelectorAll(".book").forEach(book => {
    const title = book.dataset.title.toLowerCase();
    book.style.display = title.includes(search) ? "" : "none";
  });
});

function abrirLivro(titulo) {
  localStorage.setItem("litmind_livro_selecionado", titulo);
  window.location.href = "livro.html";
}
