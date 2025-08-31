import { WsReactBaseComponent } from 'ws-react-base-components';

export default class BaseTSComponent<P, S> extends WsReactBaseComponent<P, S> {
    mainRef: HTMLElement | null = null;
    viewElementOnScreen: boolean = false;

    /**
     * Разрешение экрана меньше либо равно 1024 пикселям
     */
    width1024 = (): boolean => {
        const resolution = 1024;
        let currentWidth = document.body.clientWidth;
        if (!currentWidth) {
            return false;
        }
        return currentWidth <= resolution;
    };

    /**
     * Разрешение экрана меньше либо равно 990 пикселям
     */
    width990 = (): boolean => {
        const resolution = 990;
        let currentWidth = document.body.clientWidth;
        if (!currentWidth) {
            return false;
        }
        return currentWidth <= resolution;
    };

    /**
     * Что-то делаем, когда элемент появляется в области видимости
     */
    checkViewElement = (callback: any) => {
        if (!this.mainRef) {
            return;
        }
        const timeout: number = 100;
        let interval = window.setInterval(() => {
            if (!this.mainRef) {
                window.clearInterval(interval);
                return;
            }
            if (window.outerHeight > this.mainRef.getBoundingClientRect().top) {
                window.clearInterval(interval);
                this.viewElementOnScreen = true;
                this.forceUpdate();
                if (callback) {
                    callback();
                }
            }
        },                                timeout);
        return;
    };
}
