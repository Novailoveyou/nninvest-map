import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { LanguageService } from 'source/Global/services/languageService';
import { WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { TemplateService } from '../../../Global/services/templateService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { AVAILABLE_STATUS_OBJECT } from '../../../Map/enums/availableStatus';
import { BUSINESS_STATUS_OBJECT_ENTITY } from '../../../Map/enums/businessStatusObjects';
import { STATUS_OBJECT } from '../../../Map/enums/statusObject';
import { TYPE_OBJECT } from '../../../Map/enums/typeObject';
import { VISUAL_TYPE_OBJECT } from '../../../Map/enums/visualTypeObject';
import { WEIGHT_OBJECT } from '../../../Map/enums/weight';
import * as objectActions from '../../actions/objectActions';
import * as objectLayerActions from '../../actions/objectLayerActions';
import * as typeOfOwnershipsActions from '../../actions/typeOfOwnershipsActions';
import TYPE_AREA from '../../enums/typeArea';
// import { FIELDS_OBJECT } from '../../services/objectUpdateValidation';
import { objectEditTemplate } from '../../templates/objects/edit';
import AdminBaseObject from './adminBaseObjectContainer';

class AdminObjectEditPage extends AdminBaseObject {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            rreestr: null,
            isEditByAutoDraw: false,
            status: null,
            type: null,
            categories: [],
            categoriesForCreate: [],
            searchString: '',
            statuses: Object.values(STATUS_OBJECT).filter((status) =>
                this.isInvestAuthorized === true
                    ? status.value !== STATUS_OBJECT.ACTIVE.value
                    : status.value !== STATUS_OBJECT.ON_PLACEMENT.value,
            ),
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
            typesArea: Object.values(TYPE_AREA),
            visualTypes: Object.values(VISUAL_TYPE_OBJECT),
            availableStatusObject: Object.values(AVAILABLE_STATUS_OBJECT),
            businessStatusObject: Object.values(BUSINESS_STATUS_OBJECT_ENTITY),
            onlyMy: false,
            filterCategories: [],
            weights: Object.values(WEIGHT_OBJECT),
            selectLanguage: LanguageService.getSelectLanguage()
                ? LanguageService.getSelectLanguage()
                : this.props.language.languages.filter((el) => !!el.default)[0],
            loadedFiles: [],

            // powerSupply: false,
            // heatSupply: false,
            // gasSupply: false,
            // waterSupply: false,
            // waterDisposal: false,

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

            viewerIsOpen: false,
            currImg: 0,
        };

        this.availableIndustries = [];
        this.availableMunicipalAreas = [];
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (newProps.match.params.objectId === this.props.match.params.objectId) {
            return;
        }
        this.updateContent(true, newProps);
        this.setState(
            {
                categories: newProps.categories.map((item) => {
                    item.isSelected = false;
                    return item;
                }),
            },
            () => {
                this.setState({ categories: [] }, () => this.updateCategoriesForCreate());
            },
        );
    }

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
        this.promiseWithLoading(objectActions.getItem(props.match.params.objectId)).then((res) => {
            if (!res.availableEdit) {
                // WsReactBaseService.showToast(toast.success('Вы не имеете права редактировать этот объект'));
                this.goToState('/admin/objects');
                return;
            }
            res.titleVisible = res.title[this.defaultLanguageValue];
            if (res.category && res.category.fullName) {
                res.category.fullName = res.category.fullName[this.defaultLanguageValue];
            }
            if (res.color) {
                // eslint-disable-next-line no-self-assign
                res.color = res.color;
            } else {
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
            }
            // res.color = res.color ? res.color : !res.category.color && !!res.category.parentId ? props.categories.find(category => category.id === res.category.parentId).color : res.category.color;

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
                const industry = this.getItemsByLang(this.state.availableIndustries, 'label').find(
                    (item) => item.value === res.industry,
                );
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
                // res.landTenure = landTenure ? Object.assign({}, landTenure, { label: landTenure.label[this.defaultLanguageValue] }) : null;
            }

            if (res.layer) {
                const layer = this.getItemsByLang(this.state.availableObjectLayers, 'label').find(
                    (item) => item.value === res.layer,
                );
                res.layer = layer ? layer : null;
            }

            // if (res.createDateObject) {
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
                    this.asyncHandleCadastrBlur(res.cadastralNumber);
                    this.updateCategoryFromObject();
                    // autosize(document.querySelectorAll('textarea'));
                },
            );
        });
        // .catch(() => this.goToState('/admin/objects'));
    }

    /**
     * Действия обновления элемента
     */
    async actionUpdateItem() {
        let item = this.state.item;
        if (
            this.isInvestAuthorized === true &&
            item.status !== null &&
            item.status.value === STATUS_OBJECT.ACTIVE.value
        ) {
            item.status = STATUS_OBJECT.ON_PLACEMENT;
        }
        // console.log(item.convertToDTO());
        let res = await this.promiseWithLoading(objectActions.updateItem(item.convertToDTO()));
        WsReactBaseService.showToast(toast.success('Объект успешно сохранён'));
        this.goToState('/admin/object/' + res.id + '/view');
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
                // WsReactBaseService.showToast(toast.success('Объект успешно удалён'));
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
                {objectEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminObjectEditPage);
