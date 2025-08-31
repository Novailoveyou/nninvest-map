import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { LanguageService } from 'source/Global/services/languageService';
import { TemplateService } from 'source/Global/services/templateService';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';
import { WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { STATUS_OBJECT } from '../../../Map/enums/statusObject';
import * as objectActions from '../../actions/objectActions';
import * as objectLayerActions from '../../actions/objectLayerActions';
import * as typeOfOwnershipsActions from '../../actions/typeOfOwnershipsActions';
import { objectViewTemplate } from '../../templates/objects/view';
import AdminBaseObject from './adminBaseObjectContainer';

class AdminObjectViewPage extends AdminBaseObject {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            selectLanguage: LanguageService.getSelectLanguage()
                ? LanguageService.getSelectLanguage()
                : this.props.language.languages.filter((el) => !!el.default)[0],

            statuses: Object.values(STATUS_OBJECT).filter((status) =>
                this.isInvestAuthorized === true ? status.value !== 'ACTIVE' : true,
            ),
            availableIndustries: [],
            availableMunicipalAreas: [],
            availableLandTenures: [],
            availableLandCategories: [],
            availableTypeOfOwnerships: [],
            availableObjectLayers: [],
            availableObjectStates: [],
            availableBooleanValues: [
                { label: LanguageService.LANGUAGES_ITEMS.YES, value: true },
                { label: LanguageService.LANGUAGES_ITEMS.NO, value: false },
            ],
            types: Object.values(TYPE_OBJECT)
                .filter(
                    (el) =>
                        TemplateService.isKhv() || el.value !== TYPE_OBJECT.INVESTMENT_SITE.value,
                )
                .map((item) =>
                    Object.assign({}, item, {
                        label: {
                            RUSSIAN: item.RUSSIAN,
                            ENGLISH: item.ENGLISH,
                            JAPANESE: item.JAPANESE,
                            CHINESE: item.CHINESE,
                            KOREAN: item.KOREAN,
                        },
                    }),
                ),

            // powerSupply: false,
            // heatSupply: false,
            // gasSupply: false,
            // waterSupply: false,
            // waterDisposal: false,

            viewerIsOpen: false,
            currImg: 0,
        };
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps.match.params.objectId === this.props.match.params.objectId) {
            return;
        }
        this.updateContent(true, newProps);
        this.saveSelectLanguageAndUpdate();
    }

    // componentDidMount() {
    //     super.componentDidMount();
    //     this.updateContent(true);
    //     this.saveSelectLanguageAndUpdate();
    // }
    componentDidMount() {
        super.componentDidMount();
        this.fetch().then(() => {
            this.updateContent(true);
            this.updateObjectCategories();
            //this.saveSelectLanguageAndUpdate();
        });
    }

    async fetch() {
        const [
            municipalAreas,
            industries,
            landCategories,
            landTenures,
            typeOfOwnerships,
            objectStates,
            objectLayers,
        ] = await Promise.all([
            categoriesActions.getAvailableMunicipalAreas(),
            categoriesActions.getAvailableIndustries(),
            categoriesActions.getAvailableLandCategories(),
            categoriesActions.getAvailableLandTenures(),
            typeOfOwnershipsActions.getAvailable(),
            categoriesActions.getAvailableObjectStates(),
            objectLayerActions.getAvailable(),
        ]);

        this.setState({
            availableIndustries: industries.map((item) => ({
                value: item._id,
                label: item.title,
            })),
            availableMunicipalAreas: municipalAreas.map((item) => ({
                value: item.id,
                label: item.title,
            })),
            availableLandCategories: landCategories.map((item) => ({
                value: item._id,
                label: item.title,
            })),
            availableLandTenures: landTenures.map((item) => ({
                value: item._id,
                label: item.title,
            })),
            availableTypeOfOwnerships: typeOfOwnerships.items.map((item) => ({
                value: item._id,
                label: item.title,
            })),
            availableObjectStates: objectStates.map((item) => ({
                value: item.id,
                label: item.title,
            })),
            availableObjectLayers: objectLayers.items.map((item) => ({
                value: item._id,
                label: item.title,
            })),
        });
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.objectId ||
                (this.state.item && props.match.params.objectId === this.state.item.id))
        ) {
            return;
        }
        // console.count("update")
        this.promiseWithLoading(objectActions.getItem(props.match.params.objectId))
            .then((res) => {
                res.titleVisible = res.title[this.defaultLanguageValue];
                if (res.category && res.category.fullName) {
                    res.category.fullName = res.category.fullName[this.defaultLanguageValue];
                }

                if (!res.category) {
                    res.color = null;
                } else {
                    if (!res.category.color && !!res.category.parentId) {
                        const category = props.categories.find(
                            (category) => category.id === res.category.parentId,
                        );
                        if (category) {
                            res.color = category.color;
                        } else {
                            res.color = res.category.color;
                        }
                    } else {
                        res.color = res.category.color;
                    }
                }

                if (res.municipalArea) {
                    const municipalArea = this.getItemsByLang(
                        this.state.availableMunicipalAreas,
                        'label',
                    ).find((item) => item.value === res.municipalArea);
                    res.municipalArea = municipalArea ? municipalArea : null;
                }
                if (res.typeOfOwnership) {
                    const typeOfOwnership = this.getItemsByLang(
                        this.state.availableTypeOfOwnerships,
                        'label',
                    ).find((item) => item.value === res.typeOfOwnership);
                    res.typeOfOwnership = typeOfOwnership ? typeOfOwnership : null;
                }
                if (res.industry) {
                    const industry = this.getItemsByLang(
                        this.state.availableIndustries,
                        'label',
                    ).find((item) => item.value === res.industry);
                    res.industry = industry ? industry : null;
                }

                if (res.stateObject) {
                    const stateObject = this.getItemsByLang(
                        this.state.availableObjectStates,
                        'label',
                    ).find((item) => item.value === res.stateObject.id);
                    res.stateObject = stateObject ? stateObject : null;
                }

                if (res.landCategory) {
                    const landCategory = this.getItemsByLang(
                        this.state.availableLandCategories,
                        'label',
                    ).find((item) => item.value === res.landCategory);
                    res.landCategory = landCategory ? landCategory : null;
                }

                if (res.landTenure) {
                    const landTenure = this.getItemsByLang(
                        this.state.availableLandTenures,
                        'label',
                    ).find((item) => item.value === res.landTenure);
                    res.landTenure = landTenure ? landTenure : null;
                }

                if (res.layer) {
                    const layer = this.getItemsByLang(
                        this.state.availableObjectLayers,
                        'label',
                    ).find((item) => item.value === res.layer);
                    res.layer = layer ? layer : null;
                }

                // if (res.createDateObject) {
                //     // eslint-disable-next-line no-self-assign
                //     res.createDateObject = res.createDateObject;
                // }

                // res.possibilityPurchasingObject = res.possibilityPurchasingObject === true ? LanguageService.getItemBySelectLanguage('Да') : LanguageService.getItemBySelectLanguage('Нет')

                // res.availabilityFreeCustomZoneRegime = res.availabilityFreeCustomZoneRegime === true ? LanguageService.getItemBySelectLanguage('Да') : LanguageService.getItemBySelectLanguage('Нет')

                const availabilityFreeCustomZoneRegime = this.getItemsByLang(
                    this.state.availableBooleanValues,
                    'label',
                ).find((item) => item.value === res.availabilityFreeCustomZoneRegime);
                if (availabilityFreeCustomZoneRegime) {
                    res.availabilityFreeCustomZoneRegime = availabilityFreeCustomZoneRegime;
                }
                const possibilityPurchasingObject = this.getItemsByLang(
                    this.state.availableBooleanValues,
                    'label',
                ).find((item) => item.value === res.possibilityPurchasingObject);
                if (possibilityPurchasingObject) {
                    res.possibilityPurchasingObject = possibilityPurchasingObject;
                }
                const expandability = this.getItemsByLang(
                    this.state.availableBooleanValues,
                    'label',
                ).find((item) => item.value === res.expandability);
                if (expandability) {
                    res.expandability = expandability;
                }
                const type = this.getItemsByLang(this.state.types, 'label').find(
                    (item) => item.value === res.type.value,
                );
                res.type = type;

                this.setState(
                    {
                        item: res,
                    },
                    () => {
                        this.updateCategoryFromObject();
                    },
                );
            })
            .catch((error) => {
                // eslint-disable-next-line no-console
                console.log(error);
                this.goToState('/admin/objects');
            });
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление объекта',
            'Вы действительно хотите удалить этот объект?',
            'Удалить',
            'Отмена',
            async () => {
                await this.promiseWithLoading(objectActions.removeItem(this.state.item.id));
                this.goToState('/admin/objects');
                WsReactBaseService.showToast(toast.success('Объект успешно удалён'));
            },
        );
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {objectViewTemplate(this)}
                <WsReactSpinner
                    context={this}
                    component='BeatLoader'
                    size={16}
                    margin='6px'
                    color='#004cb0'
                />
            </div>
        );
    }
}

function mapStateToProps(state) {
    return {
        global: state.global,
        language: state.language,
        categories: state.categories.categories,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        categoriesActions: bindActionCreators(categoriesActions, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminObjectViewPage);
