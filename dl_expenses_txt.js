"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 13
   Case Problem 2

   Author: Vanessa Dela Cruz
   Date: April 23, 2024
   
   Filename: dl_expenses.js
   
   Function List
   =============
   
   validateSummary()
      Validates the data entry in the summary field.
   
   calcClass(sumClass)
      Sums up all of the data values for elements of the sumClass class.
      
   calcExp()
      Calculates the travel expenses from all categories and dates.
      
   formatNumber(val, decimals)
      Formats the value, "val" to the number of decimals indicated 
      by "decimals", adding thousands separators.
      
   formatUSCurrency(val)
      Formats the value, "val", as U.S. currency.
      
*/

//add event listener for the load event of the window
window.addEventListener("load", function()
{
   //select all input elements with class "sum" within the "travelExp" table
   var changingCells = document.querySelectorAll("#travelExp input.sum");
   //loop through each input element
   for (var i = 0; i < changingCells.length; i++)
   {
      //adds onchange event handler to each input element, calling calcExp function
      changingCells[i].onchange = calcExp;
   }
   //get submit button element
   var submitButton = this.document.getElementById("submitButton");
   //add event listener for the click event of the submit button, calling validateSummary function
   submitButton.addEventListener("click", validateSummary);
});

//validates the data entry in the summary field
function validateSummary()
{
   //get the summary field element
   var summaryField = document.getElementById("summary");
   //check if the summary field value is missing
   if (summaryField.validity.valueMissing)
   {
      //set custom validation message
      summaryField.setCustomValidity("You must include a summary of the trip in your report.");
   }
   else
   {
      //set the custom validation message to an empty string
      summaryField.setCustomValidity("");
   }
}

//sums up all of the data values for elements of the sumClass class
function calcClass(sumClass)
{
   //get all elements belonging to the sumClass class
   var sumFields = document.getElementsByClassName(sumClass);
   //initialize sumTotal variable to keep running total
   var sumTotal = 0;
   //loop through the items in the sumFields collection
   for (var i = 0; i < sumFields.length; i++)
   {
      //extract the numeric value of the current input element
      var itemValue = parseFloat(sumFields[i].value);
      //check if itemValue is a valid number
      if (!isNaN(itemValue))
      {
         //adds the numeriv value to sumTotal
         sumTotal += itemValue;
      }
   }
   //returns the total sum
   return sumTotal;
}

//Calculates the travel expenses from all categories and dates
function calcExp()
{
   //get all tr elements within the tbody of the travelExp table
   var expTable = document.querySelectorAll("#travelExp tbody tr");
   //loop through each tr in the expTable
   for (var i = 0; i < expTable.length; i++)  
   {
      //calcuate subtotal for each row using calcClass with parameter value current "dateIndex"
      document.getElementById("subtotal" + i).value = formatNumber(calcClass("date" + i), 2);
   }
   //calculates and set the values with 2 decimal places
   document.getElementById("transTotal").value = formatNumber(calcClass("trans"), 2);
   document.getElementById("lodgeTotal").value = formatNumber(calcClass("lodge"), 2);
   document.getElementById("mealTotal").value = formatNumber(calcClass("meal"), 2);
   document.getElementById("otherTotal").value = formatNumber(calcClass("other"), 2);
   //calculates and set the values in US currency
   document.getElementById("expTotal").value = formatUSCurrency(calcClass("sum"));
}

function formatNumber(val, decimals) {
   return val.toLocaleString(undefined, {minimumFractionDigits: decimals, 
                                         maximumFractionDigits: decimals});
}

function formatUSCurrency(val) {
   return val.toLocaleString('en-US', {style: "currency", currency: "USD"} );
}
