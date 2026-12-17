const API = 'https://birds-of-ostfold-api.onrender.com/api';
// Handled by Netlify Forms, which picks up a POST to the site root.
export const sendContactFormUrl = '/';

export const accessTokenUrlEndpoint = '/auth/local';
export const registerUrlEndpoint = '/auth/local/register';
export const profileUrlEndpoint = '/profiles';
export const sightingsEndpoint = '/sightings';
export const eventsEndpoint = '/events';
export const userEndpoint = '/users';
export const uploadImageUrlEndpoint = '/upload/';
export const birdsOnlyUrl = `${API}${sightingsEndpoint}?filters[varified][$eq]=true&fields[0]=species`;

export const includeAll = 'populate=*';
export const includingImagesQuery = 'populate=photos';
export const includingSightings = 'populate=sightings,sightings.photos';
export const andSortByDate = 'sort=date%3Adesc';
export const andFilterVarified = 'filters[varified][$eq]=true';
export const andFilterUnvarified = 'filters[varified][$eq]=false';
export const andFilterPublicOnly = 'filters[public][$eq]=true';

export const reverseLocationToken = '4021193592d34d90ad859fc38004b934';
export const reverseLocationUrl = 'https://api.geoapify.com/v1/geocode/reverse';

export default API;
