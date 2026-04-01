const container = document.getElementById("container");

// 🎯 Show recommended books on page load
window.onload = function () {
  getBooks("bestsellers");
};

// 🔍 Function to search books
function searchBooks() {
  const query = document.getElementById("searchInput").value;
  getBooks(query);
}

// 🔥 Common function for both search + recommendation
function getBooks(query) {
  container.innerHTML = "<p>Loading...</p>";

  fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}`)
    .then(res => res.json())
    .then(data => {

      container.innerHTML = "";

      if (!data.items) {
        container.innerHTML = "<p>No books found</p>";
        return;
      }

      data.items.forEach(item => {
        const info = item.volumeInfo;

        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = info.imageLinks?.thumbnail || "https://via.placeholder.com/100";

        const title = document.createElement("h3");
        title.innerText = info.title || "No Title";

        const author = document.createElement("p");
        author.innerText = info.authors ? info.authors.join(", ") : "Unknown Author";

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(author);

        container.appendChild(card);
      });
    })
    .catch(err => console.log(err));
}