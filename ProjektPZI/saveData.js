(function manageEvents() {

    const STORAGE_KEY = 'raceManagerEvents';
    const formEl = document.forms['make-form'];
    const eventsArea = document.getElementById('events-container');
    const locFilter = document.getElementById('filter-loc');
    let allLocations = new Set();

    if(formEl && eventsArea) {
        loadLoc();
        ShowEvt();
        setupForm();
        Delete();
    }

    async function loadLoc() { //čitanje lokacija iz api-a
    
            const response = await fetch('https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-capital-city.json');
            const countries = await response.json();
            
            countries.forEach(country => {
                if(country.city && country.country) {
                    const locString = `${country.city} - ${country.country}`;
                    allLocations.add(locString);
                }
            });
            
            updateLoc();
       
    }

    function ShowEvt() { //funkcija za prikaz eventa
      
            eventsArea.innerHTML = '';
            const savedEvents = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            const frag = document.createDocumentFragment();
            
            savedEvents.forEach((evt, idx) => {
                const card = makeEventCard(evt, idx);
                frag.appendChild(card);
                allLocations.add(evt.location);
            });
            
            eventsArea.appendChild(frag);
       
        updateLoc();
    }

  function makeEventCard(evtData, cardId) { //funkcija za kreiranje nove event kartice u htmlu
    let card = document.createElement('div');
      card.className = 'event-card';

      if(evtData.image) {
        let img = document.createElement('img');
          img.src = evtData.image;
          img.alt = 'Event visual';
          card.appendChild(img);
      }

      let title = document.createElement('h3');
      title.textContent = evtData.title;
      card.appendChild(title);

      if(evtData.description) {
        let desc = document.createElement('p');
          desc.textContent = evtData.description;
          card.appendChild(desc);
      }

      let loc = document.createElement('p');
      loc.innerHTML = '<strong>Location:</strong> ' + evtData.location;
      card.appendChild(loc);

      let dates = document.createElement('p');
      dates.innerHTML = '<strong>Dates:</strong> ' + 
                       evtData.startDate + ' — ' + 
                       evtData.endDate;
      card.appendChild(dates);

      let delBtn = document.createElement('button');
      delBtn.className = 'delete-btn';
      delBtn.textContent = 'Remove';
      delBtn.dataset.cardId = cardId;
      card.appendChild(delBtn);

      return card;
  }

  function setupForm() {
      formEl.onsubmit = function(e) {
          e.preventDefault();
          let dateInputs = document.getElementsByClassName('date-input');
          let startVal = dateInputs[0].value;
          let endVal = dateInputs[1].value;
          
          if(!startVal || !endVal) {
              alert('Both dates required!');
              return;
          }
          
          //Validacija datuma 
          let dateValid = true;
          
            let startParts = startVal.split('/');
            let endParts = endVal.split('/');
              
            let startDate = new Date(
                  parseInt(startParts[2], 10),
                  parseInt(startParts[0], 10) - 1,
                  parseInt(startParts[1], 10)
              );
              
              let endDate = new Date(
                  parseInt(endParts[2], 10),
                  parseInt(endParts[0], 10) - 1,
                  parseInt(endParts[1], 10)
              );
              
              //Usporedba da end date ne bude prije start datea
              if(endDate < startDate) {
                  alert('End date cannot be before start date!');
                  dateValid = false;
              }
         
          
          if(!dateValid) return;

          //Kreacija novog eventa
          let newEvt = {
              title: this.elements['title'].value,
              image: this.elements['image'].value,
              description: this.elements['description'].value,
              location: this.elements['location'].value,
              startDate: startVal,
              endDate: endVal
          };
          
          //Spremanje u local storage
            let currentData = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
              currentData.push(newEvt);
              localStorage.setItem(STORAGE_KEY, JSON.stringify(currentData));
          
          
          this.reset();
          ShowEvt();
      };
  }

  function Delete() {//funkcija za brisanje event kartice
      eventsArea.addEventListener('click', function(e) {
        let tgt = e.target;
          if(tgt.classList.contains('delete-btn')) {
            let cardIdx = parseInt(tgt.dataset.cardId, 10);
              
            
                let currentEvents = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
                  if(currentEvents.length > cardIdx) {
                      currentEvents.splice(cardIdx, 1);
                      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentEvents));
                      ShowEvt();
                  }
              
          }
      });
  }

  function updateLoc() {
    if(!locFilter) return;
    
        const selected = locFilter.value;
        
        locFilter.innerHTML = '<option value="">All Locations</option>';
        
        //Dodavanje lokacija iz api-a u abecednom sljedu
        Array.from(allLocations).sort().forEach(loc => {
            const option = document.createElement('option');
            option.value = loc;
            option.textContent = loc;
            locFilter.appendChild(option);
        });
        
        locFilter.value = selected;
        
        locFilter.onchange = () => filter();
}

function filter() {
    const selectedLoc = locFilter.value;
    const events = document.getElementsByClassName('event-card');
    
    Array.from(events).forEach(card => {
        const locElement = card.querySelector('p:nth-of-type(2)');
        const cardLoc = locElement.textContent.replace('Location: ', '');
        card.hidden = selectedLoc && selectedLoc !== cardLoc;
    });
}
})();