const BACKEND_URL = 'mongodb+srv://samiamougna_db_user:93i2fnXZIWdTkVpZ@cluster0.nmsdblu.mongodb.net/tickthack';

// require('../tickethack-backend/collection/trips.json');

const searchButton = document.querySelector('.button');
const departureInput = document.querySelector('.depart');
const arrivalInput = document.querySelector('.arrival');
const dateInput = document.querySelector('.calendar');
const resultatsContainer = document.querySelector('#resultats');
const form = document.querySelector('.container-depart');




function displayResults(trips) {
     resultatsContainer.innerHTML = '';

    if (trips.length === 0) {
        // Aucun résultat trouvé
        resultatsContainer.innerHTML = `
            <img class="image-train" src="./images/notfound.png" alt="No trip found"/>
            <div class="separator-resultat"></div>
            <p>No trip found.</p>
        `;
        return;
    }

    
 
    trips.forEach(trip => {
        const tripDate = new Date(trip.date);
        const hours = tripDate.getUTCHours().toString().padStart(2, '0');
        const minutes = tripDate.getUTCMinutes().toString().padStart(2, '0');

        const bookingResultat = document.createElement('div');
        bookingResultat.className = 'trip-item';
        bookingResultat.innerHTML = `
            <span class="trip-route">${trip.departure} > ${trip.arrival}</span>
            <span class="trip-time">${hours}:${minutes}</span>
            <span class="trip-price">${trip.price}€</span>
            <button class="book-button" data-id="${trip._id}">Book</button>
        `;

        resultatsContainer.appendChild(bookingResultat);
    });
}


 form.addEventListener('submit', function(event) {
    event.preventDefault(); // Empêcher le rechargement de la page
    
    const departure = departureInput.value.trim();
    const arrival = arrivalInput.value.trim();
    const date = dateInput.value;
    
      if (!departure || !arrival || !date) {
        resultatsContainer.innerHTML = `
            <img src="./images/notfound.png" alt="Error"/>
            <div class="separator"></div>
            <p style="color: #666;">Please fill in all fields</p>
        `;
        return;
    }
     rechercherTrains(departure, arrival, date);
});



function rechercherTrains(departure, arrival, date) {
        fetch('http://localhost:3000/trips/search', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
            departure: departure,
            arrival: arrival,
            date: date
        })
    })
    .then(function(response) {
        if (!response.ok) {
            throw new Error('Dont Work!!');
        }
        return response.json();
    })
    .then(function(data) {
        displayResults(data.trips || []);
    })
    .catch(function(error) {
        console.error('Erreur:', error);
        resultatsContainer.innerHTML = `
            <img src="./images/notfound.png" alt="Error"/>
            <div class="separator"></div>
            <p style="color: #666;">Error during search. Please try again.</p>
        `;
    });
}



  const dt = new Date(trip.date);
    const time = dt.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

// Fonction pour réserver un train
function reserverTrain(tripId, departure, arrival, price) {
    console.log('Réservation:', { tripId, departure, arrival, price });
    // TODO: Implémenter la logique de réservation
    alert(`Réservation pour ${departure} → ${arrival} (${price}€)`);
}