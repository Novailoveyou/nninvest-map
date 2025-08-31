import { WsReactBaseComponent } from 'ws-react-base-components';
import { filterPanelTemplate } from './filterPanelTemplate';

interface FilterPanelProps {
    language: any;
    searchString: string | null;
    leftView: boolean;
    mobileHideFilter: boolean;
    categories: any[];
    saveCategories: any[];
    isSelectedCategoryElements: boolean;
    toggleLeftView: () => any;
    handlerClickShowAll: () => any;
    handlerClickHideAll: () => any;
    onChangeHandler: (filterValue: any) => any;
}

export interface FilterPanelInterface {
    props: FilterPanelProps;
    render(): false | JSX.Element;
    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;
    setState(param: any): void;
    widthMD(): boolean;
}

export class FilterPanel
    extends WsReactBaseComponent<FilterPanelProps, {}>
    implements FilterPanelInterface {
    render(): false | JSX.Element {
        return filterPanelTemplate(this);
    }
}

export default FilterPanel;
