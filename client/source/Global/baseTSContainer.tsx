import BaseTSComponent from './baseTSComponent';

export default class BaseTSContainer<P, S> extends BaseTSComponent<P, S> {
    config: any;
    checkResizeCallbackBind: any;

    constructor(props: P, config = {}) {
        super(props);
        this.config = config;
        this.checkResize();
        this.checkResizeCallbackBind = this.checkResizeCallback.bind(this);
    }

    componentWillUnmount() {
        if (typeof window === 'undefined') {
            return;
        }
        window.removeEventListener('resize', this.checkResizeCallbackBind);
    }

    /*
     * Обработчик изменения размеров окна браузера
     */
    checkResize() {
        if (typeof window === 'undefined') {
            return;
        }
        window.addEventListener('resize', this.checkResizeCallbackBind);
    }

    /*
     * Сохранять ширину при изменении экрана
     */
    checkResizeCallback() {
        this.forceUpdate();
    }
}
