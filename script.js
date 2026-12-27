let posts = [];

function createPost() {

    const text =
        document.getElementById("postText").value.trim();

    if (text === "") {
        alert("Please write something!");
        return;
    }

    const post = {
        id: Date.now(),
        text: text,
        likes: 0
    };

    posts.unshift(post);

    document.getElementById("postText").value = "";

    displayPosts();
}

function displayPosts() {

    const container = document.getElementById("posts");

    container.innerHTML = "";

    posts.forEach(post => {

        const div = document.createElement("div");

        div.className = "post";

        const paragraph = document.createElement("p");
        paragraph.textContent = post.text;

        const likeButton = document.createElement("button");
        likeButton.textContent = `Like (${post.likes})`;
        likeButton.onclick = () => likePost(post.id);

        div.appendChild(paragraph);
        div.appendChild(likeButton);

        container.appendChild(div);

    });
}

function likePost(id) {

    const post = posts.find(p => p.id === id);

    if (post) {
        post.likes++;
        displayPosts();
    }
}

function showLogin() {
    alert("Login feature will be connected to the backend.");
}