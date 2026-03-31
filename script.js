const container = document.getElementById("container");

fetch("https://www.googleapis.com/books/v1/volumes?q=programming")
  .then(res => res.json())
  .then(data => {

    const books = data.items;


    books.forEach(item => {

      const info = item.volumeInfo;


      const card = document.createElement("div");
      card.className = "card";

      const img = document.createElement("img");
      img.src = info.imageLinks?.thumbnail || "https://via.placeholder.com/100";

      const title = document.createElement("h3");
      title.innerText = info.title || "No Title";

      const author = document.createElement("p");
      author.innerText = info.authors ? info.authors.join(", ") : "Unknown Author";

      // 🔹 Append elements
      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(author);

      container.appendChild(card);
    });
  })
  .catch(err => console.log(err));