const BASE_URL = 'https://inmuseeadmin.onassis.org'
const API_URL = BASE_URL + '/api';

export async function getMediaByUrl(url) {
    return await fetch(BASE_URL + url)
}

export function getMediaPath(url) {
    return BASE_URL + url
}

export async function getAllArtifacts() {
    return await fetch(API_URL +
        '/artefacts?' +
        'populate[point][populate]=*&' +
        'populate[tags][populate]=*&' +
        'populate[medias][populate]=*&' +
        'populate[thumbnail][populate]=*&' +
        'populate[title][populate]=*&' +
        'populate[description][populate]=*&'
    )
        .then(res => res.json().then(json => json.data))
        // .then(async data => {
        //     // Fetch each thumbnail and add it as a field
        //     const withThumbnails = await Promise.all(
        //         data.map(async item => {
        //             // Fetch thumbnail blob
        //             let thumbnailFile = undefined;
        //             if (item?.attributes?.thumbnail?.data?.attributes?.url) {
        //                 const thumbUrl = item.attributes.thumbnail.data.attributes.url;
        //                 const thumbRes = await fetch(BASE_URL + thumbUrl);
        //                 thumbnailFile = await thumbRes.blob();
        //             }
        //             // Fetch blobs for each media file
        //             const medias = item?.attributes?.medias?.data || [];
        //             const mediasWithBlobs = await Promise.all(medias.map(async media => {
        //                 const files = media?.attributes?.files?.data || [];
        //                 const filesWithBlobs = await Promise.all(files.map(async file => {
        //                     if (file?.attributes?.url) {
        //                         const fileUrl = file.attributes.url;
        //                         const fileRes = await fetch(BASE_URL + fileUrl);
        //                         const fileBlob = await fileRes.blob();
        //                         return {
        //                             ...file,
        //                             blob: fileBlob
        //                         };
        //                     }
        //                     return file;
        //                 }));
        //                 return {
        //                     ...media,
        //                     attributes: {
        //                         ...media.attributes,
        //                         files: {
        //                             ...media.attributes.files,
        //                             data: filesWithBlobs
        //                         }
        //                     }
        //                 };
        //             }));
        //             return {
        //                 ...item,
        //                 thumbnailFile,
        //                 attributes: {
        //                     ...item.attributes,
        //                     medias: {
        //                         ...item.attributes.medias,
        //                         data: mediasWithBlobs
        //                     }
        //                 }
        //             };
        //         })
        //     );
        //     return withThumbnails;
        // })

}

export async function getAllExchibitions() {
    return await fetch(API_URL +
        '/exhibitions?populate=*'
    ).then(res => res.json().then(json => json.data))
}

export async function getAllMaps() {
    return await fetch(API_URL +
        '/maps?populate=*'
    ).then(res => res.json().then(json => json.data))
}

export async function getAllTags() {
    return await fetch(API_URL +
        '/tags?populate=*'
    ).then(res => res.json().then(json => json.data))
}