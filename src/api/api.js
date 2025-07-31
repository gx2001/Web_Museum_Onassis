const BASE_URL = 'https://inmuseeadmin.onassis.org'
const API_URL = BASE_URL + '/api';

export async function getMediaByUrl(url) {
    return await fetch(BASE_URL + url)
}

export async function getAllArtifacts() {
    return await fetch(API_URL +
        '/artefacts?' +
        'publicationState=live' +
        '&populate[1]=title,description,thumbnail,narration,tags,point,subtitle,creator,code,mapRoom,hasAR,ar_application' +
        '&populate[2]=medias.title,medias.description,medias.source,medias.files,medias.type,medias.thumbnail,' +
        '&populate[3]=ar_application.title,ar_application.packageName' +
        '&populate[4]=narration.gr,narration.en' +
        '&populate[5]=tags.title' +
        '&populate[6]=point.map'
    )
}

export async function getAllExchibitions() {
    return await fetch(API_URL +
        '/exhibitions?' +
        'publicationState=live' +
        '&populate[1]=title,description,thumbnail,mapRoom,narration' +
        '&populate[2]=artefacts.title,artefacts.thumbnail' +
        '&populate[3]=narration.gr,narration.en'
    )
}

export async function getLibrary() {
    return await fetch(API_URL +
        '/maps/1?' +
        '?publicationState=live' +
        '&populate[0]=title,svg,height,width' +
        '&populate[1]=map_rooms.name,map_rooms.point'
    )
}

export async function getOffice() {
    return await fetch(API_URL +
        '/maps/2?' +
        '?publicationState=live' +
        '&populate[0]=title,svg,height,width' +
        '&populate[1]=map_rooms.name,map_rooms.point'
    )
}

