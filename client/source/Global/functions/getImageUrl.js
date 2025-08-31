export default function (url) {
    if (typeof url !== 'string') return '';
    if (['.png', '.gif', '.jpg', '.jpeg'].some((n) => url.endsWith(n))) {
        return url;
    }
    return `${url}.jpg`;
}
