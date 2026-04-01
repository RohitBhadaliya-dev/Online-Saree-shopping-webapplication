import https from 'https';
import fs from 'fs';
import path from 'path';

const articles = [
    { title: 'Banarasi_sari', file: 'banarasi.jpg' },
    { title: 'Kanchipuram_silk_sari', file: 'kanjeevaram.jpg' },
    { title: 'Chiffon', file: 'chiffon.jpg' }, // Saree related, maybe just get something
    { title: 'Georgette_(fabric)', file: 'georgette.jpg' },
    { title: 'Mysore_silk', file: 'mysore.jpg' },
    { title: 'Chettinad_sari', file: 'chettinad.jpg' },
    { title: 'Sari', file: 'bridal.jpg' },
    { title: 'Bandhani', file: 'bandhani.jpg' },
    { title: 'Jamdani', file: 'linen.jpg' }
];

const fetchImage = (title, filename) => {
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${title}&prop=pageimages&format=json&pithumbsize=800`;

    https.get(url, { headers: { 'User-Agent': 'SareeApp/1.0' } }, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            const json = JSON.parse(data);
            const pages = json.query.pages;
            const pageId = Object.keys(pages)[0];
            const imageUrl = pages[pageId].thumbnail ? pages[pageId].thumbnail.source : null;

            if (imageUrl) {
                const fileReq = https.get(imageUrl, { headers: { 'User-Agent': 'SareeApp/1.0' } }, (imgRes) => {
                    const writeStream = fs.createWriteStream(path.join('frontend/public/images', filename));
                    imgRes.pipe(writeStream);
                    writeStream.on('finish', () => console.log(`Downloaded ${filename}`));
                });
            } else {
                console.log(`No image found for ${title}`);
            }
        });
    });
};

articles.forEach(article => fetchImage(article.title, article.file));
