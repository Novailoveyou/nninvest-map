import { WsReactBaseComponent } from 'ws-react-base-components';
import { globalConfig } from '../../../config/globalConfig';
import { template } from './templates';

interface PopupMobileProps {
    language: any;
    selectedObject: any;
    selectedMunicipalArea: any;
    showFullInfoMarkerMobile: boolean;
    swipeComponent: any;
    swipeMobilePopup: () => any;
    toggleShowFullInfoMarkerMobile: (flag: boolean) => any;
}

export interface PopupMobileInterface {
    props: PopupMobileProps;

    render(): false | JSX.Element;

    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;

    setState(param: any): void;

    widthMD(): boolean;
}

export class PopupMobile
    extends WsReactBaseComponent<PopupMobileProps, {}>
    implements PopupMobileInterface {
    render(): false | JSX.Element {
        let t = template[globalConfig.templateFolder];
        return t ? t(this) : template.defaultTemplate(this);
    }
}

export default PopupMobile;
