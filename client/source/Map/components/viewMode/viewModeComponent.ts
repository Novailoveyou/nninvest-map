import { UtilService } from '../../../Global/services/utilService';
import BaseTSComponent from '../../../Global/baseTSComponent';
import { globalConfig } from '../../../config/globalConfig';
import { template } from './templates';

export interface IViewModeProps {
    isShow: boolean;
    availableLayers: any[];
    onSelectMode: (value: any) => void;
    regionOn: boolean;
    toggleRegion: () => void;
}

export interface IViewMode {
    menuRef: HTMLElement | null;
    props: IViewModeProps;
    state: IViewModeState;
    toggleIsShow: () => void;
    hide: () => void;
}

export interface IViewModeState {
    isShow: boolean;
}

class ViewMode extends BaseTSComponent<IViewModeProps, {}> implements IViewMode {
    state = {
        isShow: false,
    };

    menuRef: HTMLElement | null = null;
    toggleIsShow() {
        this.setState({ isShow: !this.state.isShow }, () => {
            if (this.state.isShow && this.menuRef) {
                UtilService.handlerOutsideClick(
                    [this.menuRef],
                    () => this.setState({ isShow: false }),
                    false,
                );
            }
        });
    }
    hide() {
        this.setState({ isShow: false });
    }

    render(): false | JSX.Element {
        const t = template[globalConfig.templateFolder];

        return t ? t(this) : template.defaultTemplate(this);
    }
}

export default ViewMode;
