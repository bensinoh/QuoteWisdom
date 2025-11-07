// constant variables - unable to be re-assigned
const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const twitterBtn = document.getElementById('twitter');
const newQuoteBtn = document.getElementById('new-quote');
const loader = document.getElementById('loader');

// Global Variable
// let apiQuotes = []; // empty array allows for json data to load into space.

function showLoadingSpinner(){
    loader.hidden = false; // false indicates we want loader on show.
    quoteContainer.hidden = true;
}

function removeLoadingSpinner(){
    quoteContainer.hidden = false;
    loader.hidden = true;
}
// Show New Quote
function newQuote(){
    showLoadingSpinner();
    // Select a random quote from apiQuotes array
    // Math.floor will return rounded whole number
    // Math.random wull select signle random quote from array
    // Can replace apiQuotes with localquotes , in case of external data fail
    const quote = localQuotes[Math.floor(Math.random() * localQuotes.length)];

    // Check if author field is blank//null and replace with 'Unknow'
    if(!quote.author){
        authorText.textContent = 'Unknow';
    }else{
        authorText.textContent = quote.author;
    }

    if(quote.text.length > 50){
        quoteText.classList.add('long-quote');
    }else{
        quoteText.classList.remove('long-quote');
    }
    // Check Quote length to determine styling
    quoteText.textContent = quote.text;
    removeLoadingSpinner();
}
// // Get Quotes from API
// async function getQuotes() {
       showLoadingSpinner();   


function tweetQuote(){
    // backticks used for twitter url address
    // template variable added to url address to help pass the quoteText string 
    const twitterUrl = `https://twitter.com/intent/tweet?text=${quoteText.textContent} - ${authorText.textContent}`;
    window.open(twitterUrl, '_blank'); // opens twitter in a brand new browser tab 
}

newQuoteBtn.addEventListener('click',newQuote);
twitterBtn.addEventListener('click',tweetQuote);

    newQuote();