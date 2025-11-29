const generateBtn = document.getElementById("generateBtn");
const userCard = document.getElementById("userCard");

async function fetchUser() {
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    const user = data.results[0];

    userCard.innerHTML = `
        <img src="${user.picture.large}" alt="User Picture">
        <p><strong>Name:</strong> ${user.name.first} ${user.name.last}</p>
        <p><strong>Age:</strong> ${user.dob.age}</p>
        <p><strong>Gender:</strong> ${user.gender}</p>
        <p><strong>Country:</strong> ${user.location.country}</p>
        <p><strong>Email:</strong> ${user.email}</p>
    `;
}

generateBtn.addEventListener("click", fetchUser);

fetchUser();
