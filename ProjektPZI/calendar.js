//Kalendar je po uzoru na video:
//https://www.youtube.com/watch?v=lDv8YsTgSAs
!function setupDateWidgets(){

  let dateWidgets = document.getElementsByClassName('datepicker-container');
  let currentDate = new Date();
  
  Array.prototype.forEach.call(dateWidgets, function(widgetContainer){
    let dateField = widgetContainer.getElementsByClassName('date-input')[0];
    let calendarBox = widgetContainer.getElementsByClassName('datepicker')[0];
    let currentYear = currentDate.getFullYear();
    let currentMonthIdx = currentDate.getMonth();
    let chosenDate = null;

    dateField.addEventListener('click', function(ev){
      ev.stopImmediatePropagation();
      calendarBox.hidden = calendarBox.hidden ? false : true;
      if(!calendarBox.hidden) CalendarGrid();
    });

    //listener za previous 
    calendarBox.getElementsByClassName('prev')[0].addEventListener('click', function(){
      currentMonthIdx = currentMonthIdx - 1;
      if(currentMonthIdx < 0) {
        currentMonthIdx = 11;
        currentYear = currentYear - 1;
      }
      CalendarGrid();
    });
    //listener za next 
    calendarBox.getElementsByClassName('next')[0].addEventListener('click', function(){
      currentMonthIdx = currentMonthIdx + 1;
      if(currentMonthIdx > 11) {
        currentMonthIdx = 0;
        currentYear = currentYear + 1;
      }
      CalendarGrid();
    });
    //listener za selected date
    calendarBox.getElementsByClassName('dates')[0].addEventListener('click', function(ev){
      let targetElement = ev.target;
      if(targetElement.nodeName !== 'BUTTON' || targetElement.disabled) return;

      let allButtons = this.getElementsByTagName('button');
      for(let a=0; a<allButtons.length; a++){
        allButtons[a].className = allButtons[a].className.replace(' selected', '');
      }
      
      targetElement.className += ' selected';
      chosenDate = Number(targetElement.textContent);
    });

    //listener za applyanje datea
    calendarBox.getElementsByClassName('apply')[0].addEventListener('click', function(){
      if(chosenDate !== null){
        let month = (currentMonthIdx + 1).toString();
        let day = chosenDate.toString();
        dateField.value = 
          (month.length < 2 ? '0' : '') + month + '/' +
          (day.length < 2 ? '0' : '') + day + '/' +
          currentYear.toString();
      }
      calendarBox.hidden = true;
    });

    //listener za cancelanje odabira
    calendarBox.getElementsByClassName('cancel')[0].addEventListener('click', function(){
      calendarBox.hidden = true;
      chosenDate = null;
    });

    function CalendarGrid(){
      let daysContainer = calendarBox.getElementsByClassName('dates')[0];
      daysContainer.innerHTML = '';

      let prevMonthEnd = new Date(currentYear, currentMonthIdx, 0);
      let prevMonthDays = prevMonthEnd.getDate() - prevMonthEnd.getDay();
      for(let dayCounter = prevMonthDays; dayCounter <= prevMonthEnd.getDate(); dayCounter++){
        daysContainer.appendChild(createCalendarDay(dayCounter, true));
      }

      let monthDuration = new Date(currentYear, currentMonthIdx + 1, 0).getDate();
      for(let dayNumber = 1; dayNumber <= monthDuration; dayNumber++){
        let dayButton = createCalendarDay(dayNumber);
        if(dayNumber === new Date().getDate() && currentMonthIdx === new Date().getMonth() && currentYear === new Date().getFullYear()){
          dayButton.style.fontWeight = 'bold';
        }
        daysContainer.appendChild(dayButton);
      }

      let remainingSlots = 7 - (daysContainer.children.length % 7);
      if(remainingSlots < 7){
        for(let nextDay = 1; nextDay <= remainingSlots; nextDay++){
          daysContainer.appendChild(createCalendarDay(nextDay, true));
        }
      }
      
      calendarBox.querySelector('.year-input').value = currentYear;
      calendarBox.querySelector('.month-input').selectedIndex = currentMonthIdx;
    }
    
    function createCalendarDay(dayValue, isDisabled){
      let dayElement = document.createElement('button');
      dayElement.textContent = dayValue;
      dayElement.disabled = !!isDisabled;
      return dayElement;
    }
    
    CalendarGrid();
  });
  
  document.body.addEventListener('click', function(ev){
    if(!ev.target.closest('.datepicker-container')){
      Array.prototype.forEach.call(dateWidgets, function(w){
        w.getElementsByClassName('datepicker')[0].hidden = true;
      });
    }
  });
}();

