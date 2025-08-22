document.addEventListener('DOMContentLoaded', () => {
    const handymen = [
        {
            name: 'John Doe',
            specialty: 'Plumbing',
            experience: '10 years',
            contact: 'john.doe@example.com'
        },
        {
            name: 'Jane Smith',
            specialty: 'Electrical',
            experience: '8 years',
            contact: 'jane.smith@example.com'
        },
        {
            name: 'Peter Jones',
            specialty: 'Carpentry',
            experience: '15 years',
            contact: 'peter.jones@example.com'
        },
        {
            name: 'Mary Williams',
            specialty: 'Painting',
            experience: '5 years',
            contact: 'mary.williams@example.com'
        }
    ];

    const handymenList = document.getElementById('handymen-list');

    function renderHandymen() {
        handymenList.innerHTML = ''; // Clear the list before rendering
        handymen.forEach(handyman => {
            const handymanCard = document.createElement('div');
            handymanCard.classList.add('handyman-card');

            const name = document.createElement('h3');
            name.textContent = handyman.name;

            const specialty = document.createElement('p');
            specialty.textContent = `Specialty: ${handyman.specialty}`;

            const experience = document.createElement('p');
            experience.textContent = `Experience: ${handyman.experience}`;

            const contact = document.createElement('p');
            contact.textContent = `Contact: ${handyman.contact}`;

            handymanCard.appendChild(name);
            handymanCard.appendChild(specialty);
            handymanCard.appendChild(experience);
            handymanCard.appendChild(contact);

            handymenList.appendChild(handymanCard);
        });
    }

    renderHandymen();
});
