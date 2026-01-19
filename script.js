// Get references to the elements
const generateSummaryButton = document.getElementById('generate-summary');
const summaryBox = document.getElementById('summary-box');
const summaryTextArea = document.getElementById('summary-text');
let summaryText = ""; // Variable to hold the summary text

// Add an event listener to the button to generate the summary
generateSummaryButton.addEventListener('click', async function() {
    // Get the value of the input URL
    const youtubeUrl = document.getElementById('youtube-url').value;

    // Check if the input URL is valid
    if (youtubeUrl.trim() === '') {
        alert('Please enter a valid YouTube URL.');
        return;
    }

    // Show the summary box
    summaryBox.style.display = 'block';

    // Simulate a loading message
    summaryTextArea.value = 'Generating summary for: ' + youtubeUrl + '...\n\n';

    // Fetch the summary from the Flask backend
    try {
        const response = await fetch('/summarize', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ url: youtubeUrl }),
        });

        const data = await response.json();

        if (response.ok) {
            // Store the summary in the variable and display it
            summaryText = data.summary; 
            summaryTextArea.value = summaryText;
        } else {
            // Handle errors
            summaryTextArea.value = 'Error: ' + data.error;
        }
    } catch (error) {
        summaryTextArea.value = 'Error generating summary. Please try again.';
    }
});

// Download as Text
document.getElementById('download-text').addEventListener('click', function() {
    if (!summaryText) {
        alert('No summary available to download.');
        return;
    }
    const blob = new Blob([summaryText], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'summary.txt';
    link.click();
    URL.revokeObjectURL(link.href); // Clean up URL object
});

// Download as PDF
document.getElementById('download-pdf').addEventListener('click', function() {
    if (!summaryText) {
        alert('No summary available to download.');
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Add title and summary text to the PDF
    doc.setFontSize(12);
    doc.text("Summary:", 10, 10);
    doc.setFontSize(10); // Smaller font for the summary text
    const pageHeight = doc.internal.pageSize.height;
    const margin = 10;
    const lineHeight = 10;

    // Split the summary into lines to fit within the PDF width
    const summaryLines = doc.splitTextToSize(summaryText, 190); // 190 width considering margins
    let y = 20; // Start Y position for summary

    // Add each line to the PDF
    summaryLines.forEach(line => {
        if (y + lineHeight > pageHeight - margin) {
            doc.addPage(); // Add a new page if the current page is full
            y = margin; // Reset Y position for the new page
        }
        doc.text(line, 10, y);
        y += lineHeight; // Move down for the next line
    });

    doc.save('summary.pdf');
});
