(function loadLocations() {
    let locationSelect = document.getElementById('location');
    let filterSelect = document.getElementById('filter-loc');
    
    fetch('https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-capital-city.json')
        .then(function(response) { return response.json(); })
        .then(function(countries) {
            countries.forEach(function(country) {
                if (country.country && country.city) {
                    let option = document.createElement('option');
                    option.value = option.textContent = country.city + ' - ' + country.country;
                    locationSelect.add(option.cloneNode(true));
                    filterSelect.add(option);
                }
            });
        })
        .catch(function(error) {
            console.log('Failed to load locations:', error);
            let option = document.createElement('option');
            option.textContent = 'Error loading locations';
            locationSelect.add(option);
            filterSelect.add(option.cloneNode(true));
        });
})();