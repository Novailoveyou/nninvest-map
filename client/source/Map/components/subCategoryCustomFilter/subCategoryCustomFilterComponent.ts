import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { category21Filter } from './category21Filter';
import { category64Filter } from './category64Filter';
import { initDisabledTypes } from 'source/Map/templates/municipalAreaCenters';
import { ILanguage } from '../../../Global/interfaces/ILanguage';

interface ISubCategoryCustomFilterProps {
    category: any;
    language: ILanguage[];
    getObjectsList: (params: any) => void;
    disabled?: boolean;
}

interface ISubCategoryCustomFilterState {
    type: {
        value: string;
        availableValues: string[];
    };
    typeOfMemberships: {
        value: {
            id: string | null;
            title: any;
        };
        availableValues: any[];
    };
    industry: {
        value: {
            id: string | null;
            title: any;
        };
        availableValues: any[];
    };
    distance: {
        values: number[];
        domain: number[];
        step: number;
    };
    additionalInvestment: {
        values: number[];
        domain: number[];
        step: number;
    };
    area: {
        values: number[];
        domain: number[];
        step: number;
    };
    sumInvests: {
        values: number[];
        domain: number[];
        step: number;
    };

    categoryIds: string[];

    investmentTypesLangMap: any;
}

export interface ISubCategoryCustomFilter {
    props: ISubCategoryCustomFilterProps;
    state: ISubCategoryCustomFilterState;
    onChangeCategory21Input: (numbers: number[]) => void;
    onChangeCategory21Industry: (industry: string) => void;
    onChangeCategory21AdditionalInvestment: (numbers: number[]) => void;
    onChangeCategory64Type: (type: string) => void;
    onChangeCategory64Area: (numbers: number[]) => void;
    onChangeCategory64AreaStart: (number: number) => void;
    onChangeCategory64AreaEnd: (number: number) => void;
    onChangeCategory64Shape: (shape: string) => void;
    onChangeCategory64Distance: (numbers: number[]) => any;
    getTypeLabel: (type: string) => string;

    getText: (text: string) => string;
}

const defaultDomain = [0, 100];

export default class SubCategoryCustomFilter
    extends BaseTSContainer<ISubCategoryCustomFilterProps, ISubCategoryCustomFilterState>
    implements ISubCategoryCustomFilter
{
    defaultState: ISubCategoryCustomFilterState = {
        type: {
            value: 'TYPE',
            availableValues: ['TYPE'],
        },
        typeOfMemberships: {
            value: {
                id: null,
                title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].TYPE_OF_OWNERSHIP
                    .DEFAULT,
            },
            availableValues: [
                {
                    id: null,
                    title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64]
                        .TYPE_OF_OWNERSHIP.DEFAULT,
                },
            ],
        },
        industry: {
            value: {
                id: null,
                title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[21].INDUSTRY,
            },
            availableValues: [
                {
                    id: null,
                    title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[21].INDUSTRY,
                },
            ],
        },
        investmentTypesLangMap: {
            TYPE: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].TYPE,
            BROWNFIELD: 'BROWNFIELD',
            GREENFIELD: 'GREENFIELD',
        },
        distance: {
            values: Array.from(defaultDomain),
            domain: Array.from(defaultDomain),
            step: 1,
        },
        additionalInvestment: {
            values: Array.from(defaultDomain),
            domain: Array.from(defaultDomain),
            step: 1,
        },
        area: {
            values: Array.from(defaultDomain),
            domain: Array.from(defaultDomain),
            step: 1,
        },
        sumInvests: {
            values: Array.from(defaultDomain),
            domain: Array.from(defaultDomain),
            step: 1,
        },

        categoryIds: [],
    };

    state = { ...this.defaultState };

    timeout: number | null = null;

    listener = () => {
        let newType = Object.assign({}, this.state.type);
        let newMember = Object.assign({}, this.state.typeOfMemberships);
        let newIndustry = Object.assign({}, this.state.industry);
        let newDistance = Object.assign({}, this.state.distance);
        let newInvest = Object.assign({}, this.state.additionalInvestment);
        let newArea = Object.assign({}, this.state.area);
        let newSum = Object.assign({}, this.state.sumInvests);
        newType.value = 'TYPE';
        newMember.value = {
            id: null,
            title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[64].TYPE_OF_OWNERSHIP
                .DEFAULT,
        };
        newIndustry.value = {
            id: null,
            title: LanguageService.LANGUAGES_ITEMS.SUB_CATEGORY_FILTERS[21].INDUSTRY,
        };
        newDistance.values = [...newDistance.domain];
        newInvest.values = [...newInvest.domain];
        newArea.values = [...newArea.domain];
        newSum.values = [...newSum.domain];

        this.setState(
            {
                type: newType,
                typeOfMemberships: newMember,
                industry: newIndustry,
                distance: newDistance,
                additionalInvestment: newInvest,
                area: newArea,
                sumInvests: newSum,
            },
            () => {
                const event = new CustomEvent('search-by-subcategories', {
                    detail: {
                        params: this.getFiltersState(),
                        landCategory: null,
                        municipalArea: null,
                        isInvestSupport: false,
                        excludeTypes: initDisabledTypes,
                        // layer: {
                        //     value: [],
                        //     type: "replace"
                        // }
                    },
                });
                document.dispatchEvent(event);
            },
        );
    };

    componentDidMount() {
        this.fetch();
        document.addEventListener('reset-filters', this.listener);
    }

    componentWillUnmount() {
        if (this.listener) document.removeEventListener('reset-filters', this.listener);
    }

    async fetch() {
        const category = this.props.category;
        let layerMatch = window.location.hash.match(/layer=[\w-]+/g);
        let supportMatch = window.location.hash.match(/support=true/g);
        // const event = new CustomEvent("search-by-subcategories",
        //     { detail: {
        //         landCategory: null,
        //         municipalArea: null,
        //         isInvestSupport: !!supportMatch,
        //         layer: {
        //             value: layerMatch ? layerMatch.map(n => n.replace("layer=", "")) : [],
        //             type: "replace"
        //         }
        //     }}
        // );
        // document.dispatchEvent(event);
        const [
            availableTypes,
            distanceDomain,
            areaDomain,
            sumInvestsDomain,
            availableIndustries,
            categoryIds,
            additionalInvestmentDomain,
            typeOfOwnerships,
        ] = await Promise.all([
            categoriesActions.getAvailableCategoriesTypes(),
            categoriesActions.getAvailableDistancesDomain(),
            categoriesActions.getAvailableAreaDomain(),
            categoriesActions.getAvailableSumInvestsDomain(),
            categoriesActions.getAvailableIndustries(),
            categoriesActions.getCategoryIds(category.id),
            categoriesActions.getAvailableAdditionalInvestmentDomain(),
            categoriesActions.getAvailableTypeOfOwnerships(),
        ]);

        console.log('fetch SubCategoryCustomFilter', typeOfOwnerships.data);
        // console.log();

        this.setState(
            {
                type: {
                    value: 'TYPE',
                    availableValues: Array.from(this.state.type.availableValues).concat(
                        availableTypes,
                    ),
                },
                typeOfMemberships: {
                    value: this.state.typeOfMemberships.value,
                    availableValues: Array.from(
                        this.state.typeOfMemberships.availableValues,
                    ).concat(
                        // TODO разобраться с типами
                        typeOfOwnerships.data.map((item: any) => ({
                            id: item._id,
                            title: item.title,
                        })) ?? [],
                    ),
                },
                industry: {
                    value: this.state.industry.value,
                    availableValues: Array.from(this.state.industry.availableValues).concat(
                        availableIndustries,
                    ),
                },
                distance: {
                    values:
                        !Array.isArray(distanceDomain) || distanceDomain[1] < 1
                            ? [0, 1]
                            : Array.from(distanceDomain),
                    domain:
                        !Array.isArray(distanceDomain) || distanceDomain[1] < 1
                            ? [0, 1]
                            : Array.from(distanceDomain),
                    step: 1,
                },
                additionalInvestment: {
                    values:
                        !Array.isArray(additionalInvestmentDomain) ||
                        additionalInvestmentDomain[1] < 1
                            ? [0, 1]
                            : Array.from(additionalInvestmentDomain),
                    domain:
                        !Array.isArray(additionalInvestmentDomain) ||
                        additionalInvestmentDomain[1] < 1
                            ? [0, 1]
                            : Array.from(additionalInvestmentDomain),
                    step: 1,
                },
                area: {
                    values:
                        !Array.isArray(areaDomain) || areaDomain[1] < 1
                            ? [0, 1]
                            : Array.from(areaDomain),
                    domain:
                        !Array.isArray(areaDomain) || areaDomain[1] < 1
                            ? [0, 1]
                            : Array.from(areaDomain),
                    step: 1,
                },
                sumInvests: {
                    values:
                        !Array.isArray(sumInvestsDomain) || sumInvestsDomain[1] < 1
                            ? [0, 1]
                            : Array.from(sumInvestsDomain),
                    domain:
                        !Array.isArray(sumInvestsDomain) || sumInvestsDomain[1] < 1
                            ? [0, 1]
                            : Array.from(sumInvestsDomain),
                    step: 1,
                },

                categoryIds,
            },
            () => {
                const event = new CustomEvent('search-by-subcategories', {
                    detail: {
                        params: this.getFiltersState(),
                        landCategory: null,
                        municipalArea: null,
                        isInvestSupport: !!supportMatch,
                        excludeTypes: initDisabledTypes,
                        layer: {
                            value: layerMatch ? layerMatch.map((n) => n.replace('layer=', '')) : [],
                            type: 'replace',
                        },
                    },
                });
                document.dispatchEvent(event);
            },
        );
    }

    getStepByLength(length: number) {
        if (length < 100) {
            return 1;
        }

        let i = 0;
        let t = 2;
        while (i !== 2) {
            if (length % t === 0) {
                i++;
            }
            t++;
        }

        return t;
    }

    getText(text: string) {
        const length = 20;
        if (text.length > length) {
            return text.substring(0, length) + '...';
        }

        return text;
    }

    dispatchChangeEvent = () => {
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };

    onChangeCategory21Input = (numbers: number[]) => {
        this.state.sumInvests.values = numbers;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };
    onChangeCategory21AdditionalInvestment = (numbers: number[]) => {
        this.state.additionalInvestment.values = numbers;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };

    onChangeCategory64Type = (type: string) => {
        this.state.type.value = type;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };
    onChangeCategory64Area = (numbers: number[]) => {
        this.state.area.values = numbers;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };
    onChangeCategory64Shape = (typeOfMemberships: string) => {
        let newData = this.state.typeOfMemberships;
        newData.value = JSON.parse(typeOfMemberships);
        this.setState({
            typeOfMemberships: newData,
        });
        // this.state.typeOfMemberships.value = typeofMemberships;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };
    onChangeCategory64Distance = (numbers: number[]) => {
        this.state.distance.values = numbers;
        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };
    onChangeCategory21Industry = (industry: string) => {
        // console.log("SubCategoryCustomFilter -> onChangeCategory21Industry -> industry", industry)
        let newData = this.state.industry;
        newData.value = JSON.parse(industry);
        this.setState({
            industry: newData,
        });

        const event = new CustomEvent('search-by-subcategories', {
            detail: { params: this.getFiltersState() },
        });
        document.dispatchEvent(event);
    };

    onChangeCategory64AreaStart = (number: any) => {
        let area = Object.assign({}, this.state.area);
        if (!number) {
            area.values[0] = number;
        } else {
            area.values[0] = Number(number);
        }

        this.setState({
            area,
        });

        if (number) {
            if (this.timeout) {
                clearTimeout(this.timeout);
                this.timeout = null;
            }
            this.timeout = setTimeout(this.dispatchChangeEvent, 1000);
        }
    };

    onChangeCategory64AreaEnd = (number: any) => {
        let area = Object.assign({}, this.state.area);
        if (!number) {
            area.values[1] = number;
        } else {
            area.values[1] = Number(number);
        }

        this.setState({
            area,
        });

        if (number) {
            if (this.timeout) {
                clearTimeout(this.timeout);
                this.timeout = null;
            }
            this.timeout = setTimeout(this.dispatchChangeEvent, 1000);
        }
    };

    getFiltersState() {
        const category = this.props.category;
        const ids = [category.id, ...this.state.categoryIds];

        let query: { [key: string]: any } = {};

        for (const id of ids) {
            if (
                category.category &&
                category.category.value === TYPE_OBJECT.INVESTMENT_OBJECT.value
            ) {
                query[id] = {
                    categoryId: id,
                    sumInvests: {
                        values: this.state.sumInvests.values,
                        domain: this.state.sumInvests.domain,
                    },
                    industry: this.state.industry.value.id,
                };
            }
            if (category.category && category.category.value === TYPE_OBJECT.PROPERTY.value) {
                query[id] = {
                    categoryId: id,
                    typeOfOwnership: this.state.typeOfMemberships.value.id,
                    type: this.state.type.value,
                    distanceToNN: {
                        values: this.state.distance.values,
                        domain: this.state.distance.domain,
                    },
                    area: {
                        values: this.state.area.values,
                        domain: this.state.area.domain,
                    },
                };
            }
        }

        return query;
    }

    getTypeLabel(type: string) {
        // @ts-ignore
        return this.state.investmentTypesLangMap[type];
    }

    render(): false | JSX.Element {
        const category = this.props.category;
        const value = category.category ? category.category.value : TYPE_OBJECT.PROPERTY.value;
        switch (value) {
            case TYPE_OBJECT.INVESTMENT_OBJECT.value:
                return category21Filter(this);
            case TYPE_OBJECT.PROPERTY.value:
                return category64Filter(this);
            default:
                return false;
        }
    }
}
