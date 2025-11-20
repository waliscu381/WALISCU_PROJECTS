// ===== SLIDER & PRODUCT SECTION =====
const wrapper = document.querySelector(".sliderWrapper");
const menuItems = document.querySelectorAll(".menuItem");

// Product data
const products = [
  { id: 1, title: "RAGING SAGA", price: 0, about: "hello world", colors: [{ code: "black", img: "./img/air.png" }, { code: "darkblue", img: "./img/air2.png" }] },
  { id: 2, title: "CHINNA", price: 0, about: "hello world", colors: [{ code: "lightgray", img: "./img/jordan.png" }, { code: "green", img: "./img/jordan2.png" }] },
  { id: 3, title: "Blazer", price: 109, about: "hello world", colors: [{ code: "lightgray", img: "./img/blazer.png" }, { code: "green", img: "./img/blazer2.png" }] },
  { id: 4, title: "Crater", price: 129, about: "hello world", colors: [{ code: "black", img: "./img/crater.png" }, { code: "lightgray", img: "./img/crater2.png" }] },
  { id: 5, title: "Hippie", price: 99, about: "hello world", colors: [{ code: "gray", img: "./img/hippie.png" }, { code: "black", img: "./img/hippie2.png" }] }
];

let choosenProduct = products[0];
let currentIndex = 0;

// DOM elements
const currentProductImg = document.querySelector(".productImg");
const currentProductTitle = document.querySelector(".productTitle");
const currentProductPrice = document.querySelector(".productPrice");
const currentProductAbout = document.querySelector(".productDesc");
const currentProductColors = document.querySelectorAll(".color");
const currentProductSizes = document.querySelectorAll(".size");

// ===== MENU ITEM CLICK (BOTTOM NAV) =====
menuItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    currentIndex = index;
    slideTo(index);
    updateProduct(index);
  });
});

// ===== SLIDER FUNCTION =====
function slideTo(index) {
  const slideWidth = document.querySelector(".sliderItem").offsetWidth;
  wrapper.style.transform = `translateX(${-index * slideWidth}px)`;
  wrapper.style.transition = "transform 1s ease-in-out";
}

// Keep slider responsive
window.addEventListener("resize", () => slideTo(currentIndex));

// ===== UPDATE PRODUCT INFO =====
function updateProduct(index) {
  choosenProduct = products[index];
  currentProductTitle.textContent = choosenProduct.title;
  currentProductPrice.textContent = "$" + choosenProduct.price;
  currentProductImg.src = choosenProduct.colors[0].img;
  currentProductAbout.textContent = choosenProduct.about;

  currentProductColors.forEach((color, i) => {
    color.style.backgroundColor = choosenProduct.colors[i] ? choosenProduct.colors[i].code : "transparent";
  });
}

// ===== PRODUCT COLOR SWITCH =====
currentProductColors.forEach((color, index) => {
  color.addEventListener("click", () => {
    if (choosenProduct.colors[index]) {
      currentProductImg.src = choosenProduct.colors[index].img;
    }
  });
});

// ===== PRODUCT SIZE SELECT =====
currentProductSizes.forEach((size) => {
  size.addEventListener("click", () => {
    currentProductSizes.forEach((s) => { s.style.backgroundColor = "white"; s.style.color = "black"; });
    size.style.backgroundColor = "black";
    size.style.color = "white";
  });
});

// ===== SIDEBAR MENU ITEMS =====
const menuItemsSIDE = document.querySelectorAll(".menuItemSIDE");
let currentIndexSIDE = 0;

menuItemsSIDE.forEach((item, index) => {
  item.addEventListener("click", () => {
    // Slide the main wrapper
    slideTo(index);
    // Update product info
    updateProduct(index);
    // Hide sidebar
    document.querySelector(".sidebar").style.display = 'none';
    // Update current index for resize
    currentIndexSIDE = index;
  });
});

// Keep sidebar responsive
window.addEventListener("resize", () => {
  const slideWidth = document.querySelector(".sliderItem").offsetWidth;
  wrapper.style.transform = `translateX(${-currentIndexSIDE * slideWidth}px)`;
});

// ===== SIDEBAR TOGGLE =====
function showSidebar() { document.querySelector('.sidebar').style.display = 'flex'; }
function hideSidebar() { document.querySelector('.sidebar').style.display = 'none'; }
document.querySelector('.sidebarClose')?.addEventListener('click', hideSidebar);

// ===== SEARCH FUNCTIONALITY =====
// Main nav search
function filterMain() {
  const input = document.getElementById("navSearch");
  const filter = input.value.toUpperCase();
  const dropdown = document.getElementById("navDropdown");
  const items = dropdown.getElementsByTagName("a");

  let hasMatch = false;
  for (let item of items) {
    const text = item.textContent.toUpperCase();
    if (filter && text.includes(filter)) {
      item.style.display = "block";
      hasMatch = true;
    } else {
      item.style.display = "none";
    }
  }
  dropdown.style.display = hasMatch ? "block" : "none";
}

// Sidebar search
function filterFunctionSidebar() {
  const input = document.getElementById("myInputSidebar");
  const filter = input.value.toUpperCase();
  const dropdown = document.getElementById("myDropdownSidebar");
  const links = dropdown.getElementsByTagName("a");

  let hasMatch = false;
  let visibleCount = 0;

  for (let i = 0; i < links.length; i++) {
    const txtValue = links[i].textContent || links[i].innerText;
    if (txtValue.toUpperCase().includes(filter)) {
      links[i].style.display = "";
      hasMatch = true;
      visibleCount++;
      const startIndex = txtValue.toUpperCase().indexOf(filter);
      const endIndex = startIndex + filter.length;
      links[i].innerHTML =
        txtValue.substring(0, startIndex) +
        "<span class='highlight'>" +
        txtValue.substring(startIndex, endIndex) +
        "</span>" +
        txtValue.substring(endIndex);
    } else {
      links[i].style.display = "none";
    }
  }

  if (filter && hasMatch) {
    dropdown.classList.add("show");
    dropdown.style.height = Math.min(visibleCount * 40, 230) + "px";
  } else {
    dropdown.classList.remove("show");
    dropdown.style.height = "";
  }
}

// Sidebar search link click
const dropdownLinksSidebar = document.querySelectorAll("#myDropdownSidebar a");
dropdownLinksSidebar.forEach((link) => {
  link.addEventListener("click", function () {
    document.getElementById("myInputSidebar").value = this.textContent;
    const dropdown = document.getElementById("myDropdownSidebar");
    dropdown.classList.remove("show");
    dropdown.style.height = "";
    dropdownLinksSidebar.forEach((l) => (l.innerHTML = l.textContent));
  });
});

document.addEventListener("click", function (event) {
  const dropdown = document.getElementById("myDropdownSidebar");
  const input = document.getElementById("myInputSidebar");
  if (!dropdown.contains(event.target) && event.target !== input) {
    dropdown.classList.remove("show");
    dropdown.style.height = "";
    dropdownLinksSidebar.forEach((l) => (l.innerHTML = l.textContent));
  }
});
