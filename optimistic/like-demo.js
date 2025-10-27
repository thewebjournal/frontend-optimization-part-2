function fakeApiLike(id) {
    return new Promise((resolve, reject) => {
        const delay = Math.random() * 2000 + 500;
        setTimeout(() => {
            Math.random() < 0.2 ? reject("Network error") : resolve("Success");
        }, delay);
    });
}

// ---------------------
// Normal Update (wait for server)
// ---------------------
async function normalLike(id) {
    const button = document.getElementById(`normal-${id}`);
    button.classList.add("loading");

    try {
        await fakeApiLike(id);
        button.classList.remove("loading");
        button.classList.add("liked");
    } catch (error) {
        button.classList.remove("loading");
        alert("Failed to like post!");
    }
}

// ---------------------
// Optimistic Update
// ---------------------
async function optimisticLike(id) {
    const button = document.getElementById(`like-${id}`);
    button.classList.add("liked");

    try {
        await fakeApiLike(id);
        console.log(`Post ${id} liked on server`);
    } catch (error) {
        button.classList.remove("liked");
        button.classList.add("error-flash");

        const msg = document.createElement("span");
        msg.className = "error-msg";
        msg.textContent = "Failed!";
        button.parentElement.appendChild(msg);

        setTimeout(() => {
            msg.remove();
            button.classList.remove("error-flash");
        }, 2000);
    }
}









document.querySelectorAll(".like-btn").forEach(btn => {
    if (btn.id.startsWith("normal-")) {
        btn.addEventListener("click", () => {
            const id = btn.id.split("-")[1];
            normalLike(id);
        });
    } else if (btn.id.startsWith("like-")) {
        btn.addEventListener("click", () => {
            const id = btn.id.split("-")[1];
            optimisticLike(id);
        });
    }
});
