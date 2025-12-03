
var userName = localStorage.getItem("name");

document.getElementById("userDisplay").innerText = userName ? userName : "Guest";

var posts = JSON.parse(localStorage.getItem("posts")) || [];


function loadPosts() {
  var postCard = document.getElementById("postCard");
  postCard.innerHTML = "";

  posts.forEach((post, index) => {
    postCard.innerHTML += `
      <div class="card mt-3" style="width: 18rem;" data-index="${index}">
        <div class="card-body">
          <h5 class="card-title">${post.title}</h5>
          <p class="card-text">${post.message}</p>
          <div class="ms-auto m-2">
            <button class="btn btn-success btn-sm" onclick="editPost(${index})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deletePost(${index})">Delete</button>
          </div>
        </div>
      </div>
    `;
  });
}
loadPosts();

// Save posts to localStorage
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Add new post
function post() {
  var title = document.getElementById("title").value.trim();
  var message = document.getElementById("message").value.trim();

  if (!title || !message) {
    Swal.fire({
      icon: "error",
      title: "Empty Post...",
      text: "Enter title & description",
    });
    return;
  }

  posts.push({ title, message });
  savePosts();
  loadPosts();

  // Clear inputs
  document.getElementById("title").value = "";
  document.getElementById("message").value = "";
}

// Edit a post
function editPost(index) {
  document.getElementById("title").value = posts[index].title;
  document.getElementById("message").value = posts[index].message;

  // Remove old post so it can be updated on save
  posts.splice(index, 1);
  savePosts();
  loadPosts();
}

// Devare a post
function deletePost(index) {
  posts.splice(index, 1);
  savePosts();
  loadPosts();
}

// Change profile photo
function changePhoto(event) {
  var file = event.target.files[0];
  var reader = new FileReader();

  reader.onload = function () {
    localStorage.setItem("userImage", reader.result);
    document.getElementById("profilePic").src = reader.result;
  };

  if (file) reader.readAsDataURL(file);
}
