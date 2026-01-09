(async () => {
  try {
    const year = 2026;
    const month = 0; // January
    
    console.log(`Testing calendar API for ${year}-${month + 1}...\n`);
    
    const response = await fetch(`http://localhost:3001/api/calendar?year=${year}&month=${month}`);
    
    if (!response.ok) {
      console.error('API Error:', response.status, response.statusText);
      return;
    }
    
    const events = await response.json();
    
    console.log(`Total events returned: ${events.length}\n`);
    
    events.forEach(event => {
      const date = new Date(event.date).toLocaleDateString();
      console.log(`${event.title}`);
      console.log(`  Type: ${event.type}, Color: ${event.color}, Date: ${date}\n`);
    });
    
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
