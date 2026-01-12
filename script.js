async function searchRecipe() {
  const query = document.getElementById("searchInput").value;
  const recipesDiv = document.getElementById("recipes");
  recipesDiv.innerHTML = "";

  if (!query) {
    recipesDiv.innerHTML = "<p>Please enter an ingredient!</p>";
    return;
  }

  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.meals) {
      data.meals.slice(0, 5).forEach(meal => {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe";
        recipeCard.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
          <a href="https://www.themealdb.com/meal/${meal.idMeal}" target="_blank">View Recipe 🍽️</a>
        `;
        recipesDiv.appendChild(recipeCard);
      });
    } else {
      recipesDiv.innerHTML = "<p>No recipes found for that ingredient 😔</p>";
    }
  } catch (error) {
    recipesDiv.innerHTML = "<p>Error fetching data. Try again later.</p>";
  }
}
