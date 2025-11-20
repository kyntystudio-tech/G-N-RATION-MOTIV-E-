const membres = [
    {
        nom: "MODESTE BIMONA",
        role: "Coordonnateur général",
        photo: "membre1.jpg"
    },
    {
        nom: "NEEMA BARUTI",
        role: "coordonnateur adjoint",
        photo: "membre2.jpg"
    },
    {
        nom: "BILLY ILUNGA",
        role: "Secrétaire général ",
        photo: "membre3.jpg"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("team-container");

    membres.forEach(m => {
        const card = document.createElement("div");
        card.classList.add("member");

        card.innerHTML = `
            <img src="${m.photo}" alt="${m.nom}">
            <h3>${m.nom}</h3>
            <p>${m.role}</p>
        `;

        container.appendChild(card);
    });
});