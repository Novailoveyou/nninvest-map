import $ from 'jquery';
import { globalConfig } from '../../config/globalConfig';

export class PreloaderService {
    /**
     * Скрываем блок с прелоадером
     */
    static hidePreloader() {
        $('#preloader_' + globalConfig.templateFolder).hide();
    }
}
