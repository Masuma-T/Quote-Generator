// Array of quotes

const quotes = [
  {
    text: "You are the main character, act like it ✨",
    author: "Girly Pop Wisdom",
    color: "#ffc1e3" // pastel pink
  },
  {
    text: "Your sparkle doesn’t dim just because someone else shines 💎",
    author: "Unknown",
    color: "#d5c7f7" // lavender
  },
  {
    text: "Romanticize your life, even the little things ☕🌸",
    author: "Self-Love Queen",
    color: "#c8f7dc" // mint green
  },
  {
    text: "Confidence is your best accessory 💄",
    author: "Girly Pop",
    color: "#ffe5b4" // peach
  },
  {
    text: "Sis, your vibe is magnetic—don’t doubt it 💕",
    author: "Affirmation Club",
    color: "#ffd6e8" // blush pink
  },
  {
    text: "Pink isn’t just a color, it’s a whole mood 💖",
    author: "Chic Thoughts",
    color: "#fdd7e4" // bubblegum
  },
  {
    text: "Glitter in your veins, power in your brain ✨",
    author: "Girl Boss Energy",
    color: "#e3f2fd" // baby blue
  },
  {
    text: "You don’t chase, you attract. Let the universe work 🌙",
    author: "Spiritual Baddie",
    color: "#ede7f6" // soft lilac
  },
  {
    text: "Stay soft, the world needs your sparkle 🌸",
    author: "Gentle Reminder",
    color: "#f8bbd0" // rose pink
  },
  {
    text: "Girl, you are the plot twist 💅",
    author: "Positive Pop",
    color: "#fff9c4" // pastel yellow
  }
];
// Select elements
const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const copyBtn = document.getElementById('copy-quote');
const toggleThemeBtn = document.getElementById('toggle-theme');



// Function to get random quote
function getRandomQuote() {
  const index = Math.floor(Math.random() * quotes.length);
  return quotes[index];
}

// Function to display quote with fade
function displayQuote() {
  const quote = getRandomQuote();

  // Fade out
  quoteEl.classList.add('fade-out');
  authorEl.classList.add('fade-out');

  // Wait for fade-out then change text
  setTimeout(() => {
    quoteEl.textContent = quote.text;
    authorEl.textContent = `— ${quote.author}`;
    document.body.style.backgroundColor = quote.color;

    // Fade back in
    quoteEl.classList.remove('fade-out');
    authorEl.classList.remove('fade-out');
  }, 500);
}
//function to copy qutoes
function copyQuote() {
  const textToCopy = `${quoteEl.textContent} ${authorEl.textContent}`;
  navigator.clipboard.writeText(textToCopy).then(() => {
    alert('Quote copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy quote.');
  });

}

//function toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    if(document.bod.classList.contains('dark-mode')){
        toggleThemeBtn.textContent = 'Switch to light mode'
    } else{
                toggleThemeBtn.textContent = 'Switch to dark mode'

    }
}

// Event listeners
newQuoteBtn.addEventListener('click', displayQuote);
copyBtn.addEventListener('click', copyQuote);
toggleThemeBtn.addEventListener('click',toggleDarkMode)

// Display initial quote
displayQuote();