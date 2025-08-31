/*eslint no-magic-numbers: [2, { "ignore": [1024, 1048576, -1, 1] }]*/

export class AttachmentService {
    static BYTE_OF_KILOBAIT = 1024;
    static BYTE_OF_MEGABAIT = 1048576;

    /**
     * Получить необходимую информацию по файлу
     * @param {*} file
     */
    static getFileField(file) {
        let result = {};
        let doublePointIndex = file.target.result.indexOf(':');
        let doublePoint2Index = file.target.result.indexOf(';');
        let doublePoint3Index = file.target.result.indexOf(',');
        result.type_file = file.target.result.substr(
            doublePointIndex + 1,
            doublePoint2Index - doublePointIndex - 1,
        );
        if (doublePoint3Index === -1) {
            doublePoint3Index = doublePoint2Index;
        }
        result.base_64 = file.target.result.substr(
            doublePoint3Index + 1,
            file.target.result.length - doublePoint3Index - 1,
        );
        result.url_encode = encodeURIComponent(result.base_64);
        result.size = file.total;
        result.result = file.target.result;
        result.sizeText = AttachmentService.getSizeText(file.total);
        result.icon = AttachmentService.mimeIcons[result.type_file]
            ? AttachmentService.mimeIcons[result.type_file].icon
            : null;
        return result;
    }

    /**
     * Получить размер файла
     * @param {*} byte
     */
    static getSizeText(byte) {
        const half = 2;
        if (byte < AttachmentService.BYTE_OF_KILOBAIT) {
            return byte + ' байт';
        } else if (byte < AttachmentService.BYTE_OF_MEGABAIT) {
            return this.modRound(byte / AttachmentService.BYTE_OF_KILOBAIT, half) + ' КБ';
        } else {
            return this.modRound(byte / AttachmentService.BYTE_OF_MEGABAIT, half) + ' МБ';
        }
    }

    /**
     * Округлить число
     * @param {*} value
     * @param {*} precision
     */
    static modRound(value, precision) {
        const ten = 10;
        let precision_number = Math.pow(ten, precision);
        return Math.round(value * precision_number) / precision_number;
    }

    static mimeIcons = {
        'image/jpeg': {
            icon: 'assets/images/mime/jpg.png',
            value: 'image/jpeg',
            isImage: true,
        },
        'image/png': {
            icon: 'assets/images/mime/png.png',
            value: 'image/png',
            isImage: true,
        },
        'image/gif': {
            icon: 'assets/images/mime/gif.png',
            value: 'image/gif',
            isImage: true,
        },
    };
}
