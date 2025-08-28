const BASE_URL = 'https://inmuseeadmin.onassis.org'
const API_URL = BASE_URL + '/api';

export async function getMediaByUrl(url) {
    const response = await fetch(BASE_URL + url);
    return response.blob()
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