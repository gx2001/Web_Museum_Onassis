const BASE_URL = 'https://inmuseeadmin.onassis.org'
const API_URL = BASE_URL + '/api';

export async function getMediaByUrl(url) {
    return await fetch(BASE_URL + url)
}

export async function getAllArtifacts() {
    return await fetch(API_URL +
        '/artefacts?populate=*'
    ).then(res => res.json().then(json => json.data))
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

export async function getLibrary() {
    return await fetch(API_URL +
        '/maps/1?populate=*'
    ).then(res => res.json().then(json => json.data))
}

export async function getOffice() {
    return await fetch(API_URL +
        '/maps/2?populate=*'
    ).then(res => res.json().then(json => json.data))
}

