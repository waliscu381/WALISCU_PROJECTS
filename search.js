function searchItems() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const items = document.querySelectorAll('#itemList li');

    items.forEach(item => {
        if (item.textContent.toLowerCase().includes(input)) {
            item.style.display = ""; // show item
        } else {
            item.style.display = "none"; // hide item
        }
    });
}