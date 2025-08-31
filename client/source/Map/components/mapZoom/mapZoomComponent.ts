import BaseTSComponent from '../../../Global/baseTSComponent';
import { mapZoomTemplate } from './mapZoomTemplate';

interface IMapZoomProps {
    isMain: boolean;
    disabledZoomIn: boolean;
    disabledZoomOut: boolean;
    mapZoomIn: () => any;
    mapZoomOut: () => any;
}

export interface IMapZoom {
    props: IMapZoomProps;
    render(): false | JSX.Element;
}

export class MapZoom extends BaseTSComponent<IMapZoomProps, {}> implements IMapZoom {
    render(): false | JSX.Element {
        return mapZoomTemplate(this);
    }
}

export default MapZoom;
