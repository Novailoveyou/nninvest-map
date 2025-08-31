import { WsReactBaseComponent } from 'ws-react-base-components';
import { searchPanelTemplate } from './searchPanelTemplate';

interface SearchPanelProps {
    language: any;
    selectedObject: any;
    mobileHideFilter: boolean;
    mobileHideSearch: boolean;
    searchTotalCount: number;
    searchItems: any[];
    searchString: string | null;
    clearSelectedObject: () => any;
    goToNextPageSearch: () => any;
    clickOnSearchElement: (item: any) => any;
    updateSearchString: (searchString: string, toggleMobileHideSearch?: boolean) => any;
}

export interface SearchPanelInterface {
    props: SearchPanelProps;
    render(): false | JSX.Element;
    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;
    setState(param: any): void;
    widthMD(): boolean;
}

export class SearchPanel
    extends WsReactBaseComponent<SearchPanelProps, {}>
    implements SearchPanelInterface {
    render(): false | JSX.Element {
        return searchPanelTemplate(this);
    }
}

export default SearchPanel;
