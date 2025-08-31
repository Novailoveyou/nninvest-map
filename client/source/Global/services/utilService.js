/*eslint no-loop-func: 0*/

class UtilService {
    static callbackOutside = () => null;
    static nodes = [];

    /**
     * Колбэк при клике
     */
    static handlerCallback = (evt) => {
        let targetElement = evt.target;
        do {
            if (
                UtilService.nodes.findIndex((node) => targetElement === node) !== -1 ||
                !targetElement
            ) {
                return;
            }
            targetElement = targetElement.parentNode;
        } while (targetElement);
        document.removeEventListener('mousedown', UtilService.handlerCallback, false);
        document.removeEventListener('touchstart', UtilService.handlerCallback, false);
        UtilService.callbackOutside();
        UtilService.nodes = [];
        UtilService.callbackOutside = () => null;
    };

    /**
     * Колбэк на клик по документу, чтобы что-нибудь сделать, если кликнули за пределы элемента
     * @param evt
     */
    static handlerOutsideClick(nodes, callbackOutside, removeHandler = false) {
        UtilService.nodes = nodes;
        UtilService.callbackOutside = callbackOutside;
        document.addEventListener('mousedown', UtilService.handlerCallback, {
            once: !!removeHandler,
        });
        document.addEventListener('touchstart', UtilService.handlerCallback, {
            once: !!removeHandler,
        });
    }
}

export { UtilService };
