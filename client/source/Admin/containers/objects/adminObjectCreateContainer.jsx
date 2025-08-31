import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from "react-toastify";
import { bindActionCreators } from 'redux';
import { LanguageService } from 'source/Global/services/languageService';
// import { WsReactBaseService } from "ws-react-base-components";
import { WsReactSpinner } from 'ws-react-spinner';
import { TemplateService } from '../../../Global/services/templateService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { AVAILABLE_STATUS_OBJECT } from '../../../Map/enums/availableStatus';
import { BUSINESS_STATUS_OBJECT_ENTITY } from '../../../Map/enums/businessStatusObjects';
import { STATUS_OBJECT } from '../../../Map/enums/statusObject';
import { TYPE_OBJECT } from '../../../Map/enums/typeObject';
import { VISUAL_TYPE_OBJECT } from '../../../Map/enums/visualTypeObject';
import { WEIGHT_OBJECT } from '../../../Map/enums/weight';
import { MapObject } from '../../../Map/models/mapObject';
// import * as objectActions from "../../actions/objectActions";
import * as objectLayerActions from '../../actions/objectLayerActions';
import * as typeOfOwnershipsActions from '../../actions/typeOfOwnershipsActions';
import TYPE_AREA from '../../enums/typeArea';
// import { FIELDS_OBJECT } from '../../services/objectUpdateValidation';
import { objectCreateTemplate } from '../../templates/objects/create';
import AdminBaseObject from './adminBaseObjectContainer';

class AdminObjectCreatePage extends AdminBaseObject {
    constructor(params) {
        super(params);
        this.state = {
            coordsString: '',
            item: new MapObject({}),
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
                    : status.value === STATUS_OBJECT.ON_PLACEMENT.value,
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
            visualTypes: Object.values(VISUAL_TYPE_OBJECT),
            typesArea: Object.values(TYPE_AREA),
            availableStatusObject: Object.values(AVAILABLE_STATUS_OBJECT),
            businessStatusObject: Object.values(BUSINESS_STATUS_OBJECT_ENTITY),
            onlyMy: false,
            filterCategories: [],
            weights: Object.values(WEIGHT_OBJECT),
            selectLanguage: LanguageService.getSelectLanguage()
                ? LanguageService.getSelectLanguage()
                : this.props.language.languages.filter((el) => !!el.default)[0],
            availableMunicipalAreas: [],
            availableIndustries: [],
            availableLandTenures: [],
            availableLandCategories: [],
            availableTypeOfOwnerships: [],
            availableObjectStates: [],
            availableObjectLayers: [],
            isFirstUpdatedTitle: false,

            isFirstUpdateLang: true,

            // powerSupply: false,
            // heatSupply: false,
            // gasSupply: false,
            // waterSupply: false,
            // waterDisposal: false,

            loadedFiles: [],

            availableBooleanValues: [
                { label: LanguageService.LANGUAGES_ITEMS.YES, value: true },
                { label: LanguageService.LANGUAGES_ITEMS.NO, value: false },
            ],

            viewerIsOpen: false,
            currImg: 0,
        };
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

        console.log(
            'municipalAreas,\n' +
                '            industries,\n' +
                '            landCategories,\n' +
                '            landTenures,\n' +
                '            typeOfOwnerships,\n' +
                '            objectStates,\n' +
                '            objectLayers,',
            municipalAreas,
            industries,
            landCategories,
            landTenures,
            typeOfOwnerships,
            objectStates,
            objectLayers,
        );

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

    componentDidMount() {
        super.componentDidMount();
        this.updateObjectCategories();
        this.createAllLanguageFieldInTitle();
        //this.saveSelectLanguageAndUpdate();
        this.fetch();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        if (
            this.state.isFirstUpdateLang &&
            newProps.language.languages &&
            newProps.language.languages.length
        ) {
            this.createAllLanguageFieldInTitle(newProps);
            this.setState({ isFirstUpdateLang: false });
        }
    }

    get municipalAreaValue() {
        return this.userInfo.isInvestAuthorized
            ? this.userInfo.municipalArea
            : this.state.item.municipalArea;
    }

    /**
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageFieldInTitle(props = this.props) {
        if (!props.language.languages || !props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        item.title = {};
        item.dopInfo = {};
        item.address = {};
        item.link = {};
        item.owner = {};
        item.contact = {};
        item.phone = {};

        item.privileges = {};
        item.specialization = {};
        item.manufacturedProducts = {};
        item.workplacesCount = {};
        item.freeAreas = {};
        item.residentsCount = {};
        item.specialPurpose = {};
        item.provisionTerms = {};
        item.transportInfrastructureAvailability = {};
        item.heatSupply = {};
        item.gasSupply = {};
        item.powerSupply = {};
        item.waterSupply = {};
        item.waterDisposal = {};
        item.realEstateOnSite = {};
        item.usageRestrictions = {};

        item.taxes = [
            {
                name: {},
                value: {},
            },
        ];
        item.features = [
            {
                name: {},
                value: {},
            },
        ];
        item.site = {};
        item.directionActivity = {};
        item.hazardClass = {};
        item.rentCost = {};
        item.restrictions = {};
        item.communicationAndInternet = {};
        item.taxesField = {};
        item.territorialZones = {};

        item.externalCode = ''; //
        item.nearestCity = {}; // +
        item.createDateObject = null; // +
        item.documents = {}; //
        item.validityYears = 0; // +
        item.totalArea = 0; // +
        item.possibilityPurchasingObject = false; // +
        item.industries = {}; //
        item.services = {}; //
        item.additionalServices = {}; //
        item.administrator = {}; // +
        item.addressAdministrator = {}; // +
        item.contactAdministrator = {}; // +
        item.time = {}; // +
        item.availabilityFreeCustomZoneRegime = false; // +
        item.residentCondition = {}; // +
        item.minInvestCost = 0; // +
        item.applicationForm = {}; //
        item.geoType = {}; //

        props.language.languages.forEach((lang) => {
            item.title[lang.value] = '';
            item.dopInfo[lang.value] = '';
            item.address[lang.value] = '';
            item.link[lang.value] = '';
            item.owner[lang.value] = '';

            item.privileges[lang.value] = '';
            item.specialization[lang.value] = '';
            item.manufacturedProducts[lang.value] = '';
            item.workplacesCount[lang.value] = '';
            item.freeAreas[lang.value] = '';
            item.residentsCount[lang.value] = '';
            item.specialPurpose[lang.value] = '';
            item.provisionTerms[lang.value] = '';
            item.transportInfrastructureAvailability[lang.value] = '';
            item.heatSupply[lang.value] = '';
            item.gasSupply[lang.value] = '';
            item.powerSupply[lang.value] = '';
            item.waterSupply[lang.value] = '';
            item.waterDisposal[lang.value] = '';
            item.realEstateOnSite[lang.value] = '';
            item.usageRestrictions[lang.value] = '';

            item.features[0].name[lang.value] = '';
            item.features[0].value[lang.value] = '';
            item.taxes[0].name[lang.value] = '';
            item.taxes[0].value[lang.value] = '';

            item.site[lang.value] = '';
            item.directionActivity[lang.value] = '';

            item.contact[lang.value] = this.defaultContact;
            item.phone[lang.value] = this.defaultPhone;

            item.rentCost[lang.value] = '';
            item.hazardClass[lang.value] = '';
            item.restrictions[lang.value] = '';
            item.communicationAndInternet[lang.value] = '';
            item.taxesField[lang.value] = '';
            item.territorialZones[lang.value] = '';

            item.industries[lang.value] = '';
            item.services[lang.value] = '';
            item.additionalServices[lang.value] = '';
            item.administrator[lang.value] = '';
            item.addressAdministrator[lang.value] = '';
            item.contactAdministrator[lang.value] = '';
            item.time[lang.value] = '';
            item.residentCondition[lang.value] = '';
            item.applicationForm[lang.value] = '';
        });
        this.setState({
            item: item,
        });
    }

    setTextFields(obj) {
        const textFields = [
            'address',
            'title',
            'owner',
            'contact',
            'phone',
            'privileges',
            'specialization',
            'manufacturedProducts',
            'workplacesCount',
            'freeAreas',
            'residentsCount',
            'specialPurpose',
            'provisionTerms',
            'transportInfrastructureAvailability',
            'heatSupply',
            'gasSupply',
            'powerSupply',
            'waterSupply',
            'waterDisposal',
            'realEstateOnSite',
            'dopInfo',
            'industries',
            'services',
            'additionalServices',
            'restrictions',
            'administrator',
            'addressAdministrator',
            'contactAdministrator',
            'time',
            'residentCondition',
            'applicationForm',
        ];
        for (const key in obj) {
            if (textFields.includes(key)) {
                if (
                    obj[key].ENGLISH &&
                    obj[key].ENGLISH &&
                    obj[key].ENGLISH.trim &&
                    obj[key].ENGLISH.trim()
                ) {
                    obj[key].ENGLISH = obj[key].RUSSIAN;
                }
                if (
                    obj[key].JAPANESE &&
                    obj[key].JAPANESE &&
                    obj[key].JAPANESE.trim &&
                    obj[key].JAPANESE.trim()
                ) {
                    obj[key].JAPANESE = obj[key].RUSSIAN;
                }
                if (
                    obj[key].CHINESE &&
                    obj[key].CHINESE &&
                    obj[key].CHINESE.trim &&
                    obj[key].CHINESE.trim()
                ) {
                    obj[key].CHINESE = obj[key].RUSSIAN;
                }
                if (
                    obj[key].KOREAN &&
                    obj[key].KOREAN &&
                    obj[key].KOREAN.trim &&
                    obj[key].KOREAN.trim()
                ) {
                    obj[key].KOREAN = obj[key].RUSSIAN;
                }
            }
        }
    }

    /**
     * Действия создания элемента
     */
    async actionCreateItem() {
        let item = this.state.item;
        item.municipalArea = this.municipalAreaValue;
        item.status = this.isInvestAuthorized === true ? STATUS_OBJECT.DRAFT : item.status;
        // let res = await this.promiseWithLoading(objectActions.createItem(item.convertToDTO()));
        this.goToState('/admin/objects');
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {objectCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminObjectCreatePage);
