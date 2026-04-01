import https from 'https';

const url = 'https://unsplash.com/napi/search/photos?query=sarees&per_page=3&page=1';

https.get(url, (res) => {
    let rawData = '';
    res.on('data', (chunk) => { rawData += chunk; });
    res.on('end', () => {
        try {
            const parsedData = JSON.parse(rawData);
            if (parsedData.results) {
                console.log('SUCCESS! Found:', parsedData.results.map(r => r.urls.regular));
            } else {
                console.log('No results array found. Response:', rawData.substring(0, 100));
            }
        } catch (e) {
            console.error('Error parsing JSON:', e.message);
        }
    });
}).on('error', (e) => {
    console.error('Got error:', e.message);
});
