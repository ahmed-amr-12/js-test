const openCloseIcon = document.querySelector(".open-close-icon");
const menu = document.querySelector(".menu");
const toggleMenu = document.querySelector(".toggle-menu");

openCloseIcon.addEventListener("click", () => {
  menu.classList.toggle("show-menu");
  toggleMenu.classList.toggle("animate");
});

document.querySelectorAll(".button").forEach((btn) => {
  btn.addEventListener("click", () => {
    menu.classList.remove("show-menu");
    toggleMenu.classList.remove("animate");
  });
});

async function getMeals() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  const data = await res.json();
  displayMeals(data.meals);
}

function displayMeals(meals) {
  let box = "";
  meals.forEach((meal) => {
    box += `
      <div class="col-md-3 col-sm-6">
        <div class="main meal-item position-relative rounded overflow-hidden" data-id="${meal.idMeal}">
          <img src="${meal.strMealThumb}" class="w-100" alt="">
          <div class="text d-flex align-items-center p-2 fs-3 fw-bold text-black w-100 h-100">
            ${meal.strMeal}
          </div>
        </div>
      </div>
    `;
  });
  rowData.innerHTML = box;

  document.querySelectorAll(".meal-item").forEach((item) => {
    item.addEventListener("click", () => getMealDetails(item.dataset.id));
  });
}

async function getMealDetails(id) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  const data = await res.json();
  const meal = data.meals[0];
  displayMealDetails(meal);
}

function displayMealDetails(meal) {
  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `
        <li class="bg-white text-black rounded p-1 m-2">
          ${meal[`strMeasure${i}`]} - ${meal[`strIngredient${i}`]}
        </li>`;
    }
  }

  rowData.innerHTML = `
    <div class="col-lg-4">
      <img src="${meal.strMealThumb}" class="w-100 rounded shadow">
      <h2 class="text-white mt-3">${meal.strMeal}</h2>
    </div>
    <div class="col-lg-8 text-white">
      <h3>Instructions</h3>
      <p>${meal.strInstructions}</p>

      <h4 class="mt-3"><strong>Area:</strong> ${meal.strArea}</h4>
      <h4><strong>Category:</strong> ${meal.strCategory}</h4>

      <h3 class="mt-4">Ingredients</h3>
      <ul class="d-flex flex-wrap">
        ${ingredients}
      </ul>

      <a href="${meal.strSource}" target="_blank" class="btn btn-success mt-3">Source</a>
      <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger mt-3">YouTube</a>
    </div>
  `;
}

document.getElementById("search").addEventListener("click", () => {
  rowData.innerHTML = `
    <div class="col-md-6">
      <input id="searchName" class="form-control bg-transparent text-white border-white mb-3"
        placeholder="Search by Name">
    </div>
    <div class="col-md-6">
      <input id="searchLetter" maxlength="1" class="form-control bg-transparent text-white border-white mb-3"
        placeholder="Search by First Letter">
    </div>
  `;

  document.getElementById("searchName").addEventListener("input", (e) => {
    searchByName(e.target.value);
  });
  document.getElementById("searchLetter").addEventListener("input", (e) => {
    searchByLetter(e.target.value);
  });
});

async function searchByName(name) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
  );
  const data = await res.json();
  data.meals ? displayMeals(data.meals) : (rowData.innerHTML = "");
}

async function searchByLetter(letter) {
  if (letter.length === 0) return;
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  const data = await res.json();
  data.meals ? displayMeals(data.meals) : (rowData.innerHTML = "");
}

document.getElementById("category").addEventListener("click", async () => {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  const data = await res.json();

  let box = "";
  data.categories.forEach((cat) => {
    box += `
      <div class="col-md-3 col-sm-6 category-item" data-cat="${cat.strCategory}">
        <div class="main position-relative rounded overflow-hidden">
          <img src="${cat.strCategoryThumb}" class="w-100">
          <div class="text fs-3 fw-bold">${cat.strCategory}</div>
        </div>
      </div>
    `;
  });

  rowData.innerHTML = box;

  document.querySelectorAll(".category-item").forEach((item) => {
    item.addEventListener("click", () => getCategoryMeals(item.dataset.cat));
  });
});

async function getCategoryMeals(cat) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`
  );
  const data = await res.json();
  displayMeals(data.meals);
}

document.getElementById("area").addEventListener("click", async () => {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  const data = await res.json();

  let box = "";
  data.meals.forEach((area) => {
    box += `
      <div class="col-md-3 col-sm-6 area-item" data-area="${area.strArea}">
        <div class="text-white text-center fs-3 p-3 border border-white rounded area">
          ${area.strArea}
        </div>
      </div>
    `;
  });

  rowData.innerHTML = box;

  document.querySelectorAll(".area-item").forEach((item) => {
    item.addEventListener("click", () => getAreaMeals(item.dataset.area));
  });
});

async function getAreaMeals(area) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  const data = await res.json();
  displayMeals(data.meals);
}

document.getElementById("ingredients").addEventListener("click", async () => {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  const data = await res.json();

  let box = "";
  data.meals.slice(0, 30).forEach((ing) => {
    box += `
      <div class="col-md-3 col-sm-6 ing-item" data-ing="${ing.strIngredient}">
        <div class="text-white text-center fs-5 p-3 border border-white rounded ingDes">
          ${ing.strIngredient}
        </div>
      </div>
    `;
  });

  rowData.innerHTML = box;

  document.querySelectorAll(".ing-item").forEach((item) => {
    item.addEventListener("click", () => getIngredientMeals(item.dataset.ing));
  });
});

async function getIngredientMeals(ing) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
  );
  const data = await res.json();
  displayMeals(data.meals);
}

getMeals();
