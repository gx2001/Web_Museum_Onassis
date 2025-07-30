export const SERVER_URL = 'https://inmuseeadmin.onassis.org/api';

export const GET_ALL_ARTEFACTS = 
  '/artefacts?' +
  'publicationState=live' +
  '&populate[1]=title,description,thumbnail,narration,tags,point,subtitle,creator,code,mapRoom,hasAR,ar_application' +
  '&populate[2]=medias.title,medias.description,medias.source,medias.files,medias.type,medias.thumbnail,' +
  '&populate[3]=ar_application.title,ar_application.packageName' +
  '&populate[4]=narration.gr,narration.en' +
  '&populate[5]=tags.title' + 
  '&populate[6]=point.map';

export const GET_ALL_EXHIBITIONS = 
  '/exhibitions?' +
  'publicationState=live' +
  '&populate[1]=title,description,thumbnail,mapRoom,narration' +
  '&populate[2]=artefacts.title,artefacts.thumbnail' +
  '&populate[3]=narration.gr,narration.en';

export const GET_SVG_MAP =
`/maps/1?` +
'?publicationState=live' +
'&populate[0]=title,svg,height,width' +
'&populate[1]=map_rooms.name,map_rooms.point';

export const GET_SVG_OFFICE_MAP =
`/maps/2?` +
'?publicationState=live' +
'&populate[0]=title,svg,height,width' +
'&populate[1]=map_rooms.name,map_rooms.point';
