
// variables Used 
const clearBtn = document.querySelector('.clear');
// For the inputs
const inputs = document.querySelectorAll('input:not(.check input)');
const inputCheckbox = document.querySelectorAll('.check input')
const amtInput = document.querySelector('input#amount');
const yearInput = document.querySelector('input#years');
const rateInput = document.querySelector('input#rate');

const errorNote = document.querySelector('#right-section-text');
const submitBtn = document.querySelector('.submit-seg');

const emptyPage = document.querySelector('.empty-page-container');
const resultPage = document.querySelector('.result-page');

const monthlyValueText = document.querySelector('[data-id="monthly-value-text"]');
const totalValueText = document.querySelector('[data-id="total-value-text"]');

let monthlyValue = document.querySelector('#monthly');
let overallValue = document.querySelector('#total');

// JavaScript to hide result page when any check button is changed 
inputCheckbox.forEach(checkBox => {
  checkBox.addEventListener('click', () => {
    emptyPage.classList.remove('hidden');
    resultPage.classList.add('hidden');
    errorNote.style.color = '';
    console.log(`${checkBox.id} has been selected`);
  }
  );
});

let totalMonthly = 0;
let totalYearly = 0;
let totalOverall = 0;

function calculateTotal() {

  const amount = Number(amtInput.value);
  const years = Number(yearInput.value);
  const rate = Number(rateInput.value);
  
  totalOverall = ((amount * 1000) * (years * 1000) * (rate * 1000) / 100000000000);
  totalYearly = (totalOverall / years);
  totalMonthly = (totalYearly / 12).toFixed(2);

  monthlyValue.innerHTML =`&pound${totalMonthly}`;
  
  return Math.round(totalOverall); 
};

function checkMortgageType() {
  let checkedRadio = '';
  inputCheckbox.forEach(radio => {
    if (radio.checked) {
      checkedRadio = radio;
    };
  });

  return checkedRadio.id;
};
function useCheckBoxID() {
  let checkBoxValue = '';
  inputCheckbox.forEach(checkBox => {
    if (checkBox.checked) {
      console.log(checkBox.value);
      checkBoxValue = checkBox.value;
    }
  })
  return checkBoxValue;
};

// Event handler for clear Btn
clearBtn.addEventListener('click', () => {
  inputs.forEach(input => {
    input.value = '';
  });
  console.log('All inputs have been cleared.');
});

// To discover values on all the three value inputs:not(checkBox)
function saveAmtValue() {
  // console.log(`The Amount input has been clicked. The Amount inputed was ${amtInput.value} years.`);
  return amtInput.value;
};
function saveYearInput() {
  const yearValue = yearInput.value;
  // console.log('The time input was clicked.');
  // console.log(`The time inputed was ${yearValue} years.`);
  return yearValue;
};
function saveRateInput() {
  const rateValue = rateInput.value;
  // console.log('The rate input has been clicked.');
  // console.log(`The rate inputed was ${rateValue} `);
  return rateValue;
};

// Event handler for the submit btn
submitBtn.addEventListener('click', () => {
  
  if (saveAmtValue() === '' || saveYearInput() === '' || saveRateInput() === '' ) {
    errorNote.style.color = 'var(--Red)';
    emptyPage.classList.remove('hidden');
    resultPage.classList.add('hidden');
    console.log(`Please complete the Input fields below.`);
    
  } else {
    totalValueText.innerHTML = `Total you'll ${useCheckBoxID()} over the term`;
    overallValue.innerHTML = `&pound${calculateTotal()}`;
    monthlyValueText.innerHTML = `Your monthly ${checkMortgageType()}`
    emptyPage.classList.add('hidden');
    resultPage.classList.remove('hidden');

  };
  
  checkMortgageType();
  
  saveAmtValue();
  saveYearInput();
  saveRateInput();

});