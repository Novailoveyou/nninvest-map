import { WsReactBaseComponent } from 'ws-react-base-components';
import { InvestProjectFieldsTemplate } from './templates/investProjectFields';
import { InvestSiteFieldsTemplate } from './templates/investSiteFields';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import * as categoriesActions from '../../actions/categoriesActions';
import { ClusterDevelopmentFieldsTemplate } from './templates/clusterFields';

export interface AdditionalFieldsInterface {
    props: AdditionalFieldsProps;
    state: AdditionalFieldsState;
    isAccessProp: (value: any) => boolean;
}

interface AdditionalFieldsProps {
    selectedObject: any;
    language: any;
}

interface AdditionalFieldsState {
    landCategoriesMap: any;
    industriesMap: any;
}

export class AdditionalFieldsComponent
    extends WsReactBaseComponent<AdditionalFieldsProps, AdditionalFieldsState>
    implements AdditionalFieldsInterface {
    state: AdditionalFieldsState = {
        landCategoriesMap: {},
        industriesMap: {},
    };

    componentDidMount() {
        this.fetch();
    }

    isAccessProp(value: any) {
        if (!value) {
            return false;
        }
        if (typeof value === 'object') {
            return Object.keys(value).length > 0 && (value.RUSSIAN || value.ENGLISH);
        }

        return value && value !== '0';
    }

    async fetch() {
        // const [industries, landCategories] = await Promise.all([categoriesActions.getAvailableIndustries(), categoriesActions.getAvailableLandCategories()]);
        // let industriesMap = {};
        // for (const industry of industries) {
        //     industriesMap[industry._id] = industry.title;
        // }
        // let landCategoriesMap = {};
        // for (const landCategory of landCategories) {
        //     landCategoriesMap[landCategory._id] = landCategory.title;
        // }
        // this.setState({ industriesMap, landCategoriesMap });
    }

    render(): false | JSX.Element {
        const item = this.props.selectedObject.item;
        if (!item) {
            return false;
        }
        const type = item.type.value;

        // Инвест проект
        if (type === TYPE_OBJECT.INVESTMENT_OBJECT.value) {
            return InvestProjectFieldsTemplate(this);
        }

        // Инвест площадка
        if (type === TYPE_OBJECT.PROPERTY.value) {
            return InvestSiteFieldsTemplate(this);
        }

        // Центры кластерного развития и бизнес инкубаторы
        if (
            type === TYPE_OBJECT.CLUSTER_DEVELOPMENT.value ||
            type === TYPE_OBJECT.BUSINESS_INCUBATORS.value
        ) {
            return ClusterDevelopmentFieldsTemplate(this);
        }

        return false;
    }
}
