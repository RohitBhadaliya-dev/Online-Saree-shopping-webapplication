import https from 'https';
import fs from 'fs';

const fetchPage = (pageNumber) => {
    return new Promise((resolve, reject) => {
        const url = `https://unsplash.com/s/photos/saree?page=${pageNumber}`;
        https.get(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
};

const getSarees = async () => {
    let ids = new Set();
    console.log("Scraping Unsplash...");
    try {
        for (let i = 1; i <= 3; i++) { // Scrape 3 pages
            const html = await fetchPage(i);
            const matches = html.match(/images\.unsplash\.com\/photo-[a-zA-Z0-9\-]+/g);
            if (matches) {
                matches.forEach(m => ids.add(`https://${m}?w=600&q=80`));
            }
        }
        console.log(`Found ${ids.size} unique saree images!`);
        fs.writeFileSync('saree_urls.json', JSON.stringify(Array.from(ids), null, 2));
    } catch (e) {
        console.error(e);
    }
};

getSarees();
