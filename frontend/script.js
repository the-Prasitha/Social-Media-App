const API = "http://localhost:5000/posts";

// CREATE POST
async function createPost(){

    let content = document.getElementById("postContent").value;

    if(content === ""){
        alert("Write something!");
        return;
    }

    await fetch(API + "/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: "prasitha",
            content: content
        })
    });

    document.getElementById("postContent").value = "";

    loadPosts();
}


// LOAD POSTS
async function loadPosts(){

    let res = await fetch(API);
    let posts = await res.json();

    let feed = document.getElementById("feed");
    feed.innerHTML = "";

    posts.forEach(post => {

        feed.innerHTML += `
        <div class="post">
            <p>${post.content}</p>

            <button onclick="likePost('${post._id}')">
                ❤️ Like (${post.likes.length})
            </button>

            <br><br>

            <input id="comment-${post._id}" placeholder="Write a comment..." />
            <button onclick="addComment('${post._id}')">Comment</button>

            <div id="comments-${post._id}"></div>

        </div>
        `;

        // Load comments for each post
        loadComments(post._id);
    });
}


// LIKE / UNLIKE
async function likePost(postId){

    await fetch(API + "/like/" + postId, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: "prasitha"
        })
    });

    loadPosts();
}


// ADD COMMENT
async function addComment(postId){

    let text = document.getElementById("comment-" + postId).value;

    if(text === ""){
        alert("Write a comment!");
        return;
    }

    await fetch("http://localhost:5000/comments/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            postId: postId,
            userId: "prasitha",
            text: text
        })
    });

    loadPosts();
}


// LOAD COMMENTS
async function loadComments(postId){

    let res = await fetch("http://localhost:5000/comments/" + postId);
    let comments = await res.json();

    let container = document.getElementById("comments-" + postId);

    container.innerHTML = "";

    comments.forEach(comment => {
        container.innerHTML += `<p>💬 ${comment.text}</p>`;
    });
}


// INITIAL LOAD
loadPosts();