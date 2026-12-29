//your code here!

const infiList = document.getElementById("infi-list");
let itemCount = 0;

// Function to create and append items
function createItems(start, end) {
    for (let i = start; i <= end; i++) {
        const item = document.createElement("li");
        item.classList.add("item");
        item.textContent = `Item ${i}`;
        infiList.appendChild(item);
    }  

    // Update the item count
    itemCount = end;
}
// Initial load of items

// Initially load 10 items
createItems(1, 10);

// Function to handle infinite scroll
function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = infiList; 

    console.log(infiList);

    if (scrollTop + clientHeight >= scrollHeight - 5) {
        // Load more items
        createItems(itemCount + 1, itemCount + 10);
    }   

}

// Attach scroll event listener
infiList.addEventListener("scroll", handleScroll);
