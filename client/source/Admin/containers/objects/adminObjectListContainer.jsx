import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
// import { WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { TemplateService } from '../../../Global/services/templateService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { AVAILABLE_STATUS_OBJECT } from '../../../Map/enums/availableStatus';
import { STATUS_OBJECT } from '../../../Map/enums/statusObject';
import { TYPE_OBJECT } from '../../../Map/enums/typeObject';
import * as objectActions from '../../actions/objectActions';
import * as typeOfOwnershipsActions from '../../actions/typeOfOwnershipsActions';
import { objectListTemplate } from '../../templates/objects/list';
import AdminBaseObject from './adminBaseObjectContainer';
import ObjectsDownloadUploadService from '../../services/objectDownloadUploadService';
// import { OBJECT_UPDATE_VALIDATION } from 'source/Admin/services/objectUpdateValidation';
import { saveAs } from 'file-saver';
import { LanguageService } from 'source/Global/services/languageService';

class AdminObjectListPage extends AdminBaseObject {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            status: null,
            type: null,
            categories: [],
            filterCategories: [],
            searchString: '',
            cadastralNumber: '',
            onlyMy: false,
            statuses: Object.values(STATUS_OBJECT),
            availableStatusObject: Object.values(AVAILABLE_STATUS_OBJECT),

            municipalArea: [],
            availableMunicipalAreas: [],
            typeOfOwnership: null,
            availableTypeOfOwnership: [],
            landCategory: null,
            availableLandCategories: [],
            industry: null,
            availableIndustries: [],
            availableCategories: [],
            availableObjectStates: [],

            typeArea: null,
            availableAreaTypes: [
                { id: 'BROWNFIELD', name: 'BROWNFIELD' },
                { id: 'GREENFIELD', name: 'GREENFIELD' },
            ],
            distanceToNNMin: 0,
            distanceToNNMax: 0,
            distanceToNN: {
                availableMin: 0,
                availableMax: 0,
                domain: [0, 0],
                values: [0, 0],
                step: 1,
            },

            areaMin: 0,
            areaMax: 0,
            area: {
                availableMin: 0,
                availableMax: 0,
                domain: [0, 0],
                values: [0, 0],
                finalValues: [0, 0],
                step: 1,
            },
            distanceFromRoadMin: 0,
            distanceFromRoadMax: 0,
            distanceFromRoad: {
                availableMin: 0,
                availableMax: 0,
            },

            landTenure: [],
            availableLandTenures: [],

            heatSupply: null,
            gasSupply: null,
            powerSupply: null,
            waterSupply: null,
            waterDisposal: null,
            expandability: null,
            availableBooleanValues: [
                { name: 'Да', value: true },
                { name: 'Нет', value: false },
            ],

            freeAreas: null, //текст
            realEstateOnSite: null, //текст информация об объектах недвижимости на территории земельного участка
            residentsCount: null, //текст
            privileges: null, //текст
            transportInfrastructureAvailability: null, //текст

            provisionTerms: null, //текст условия предоставления площадки инвестору
            specialPurpose: null, //текст целевое назначение

            types: Object.values(TYPE_OBJECT).filter(
                (el) => TemplateService.isKhv() || el.value !== TYPE_OBJECT.INVESTMENT_SITE.value,
            ),
            selectLanguage: LanguageService.getSelectLanguage() ?? [],
            selectedObjects: {},
            isNotSelectedObjects: {},
        };
        // TODO разобраться и поправить выше selectLanguage
        // ? LanguageService.getSelectLanguage()
        // : this.props?.language?.languages.filter((el) => !!el.default)[0],
        let pageSize = 50;
        this.createPagination(pageSize);

        this.fileInput = null;
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateObjectCategories();
        this.fetchSearchData();
        this.saveSelectLanguageAndUpdate();
    }

    get resolvedFileTypes() {
        return ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    }

    get resolvedFileTypesInput() {
        return this.resolvedFileTypes.join();
    }

    get municipalAreaValue() {
        if (this.userInfo?.isInvestAuthorized) {
            return this.userInfo.municipalArea;
        }
        return this.state.municipalArea.length
            ? this.state.municipalArea.map((item) => item.value).join()
            : null;
    }

    async fetchSearchData() {
        try {
            let [
                municipalAreas,
                distanceToNNDomain,
                typeOfOwnerships,
                landCategories,
                industries,
                landTenures,
                areaDomain,
                categories,
                objectStates,
            ] = await this.promiseWithLoading(
                Promise.allSettled([
                    categoriesActions.getAvailableMunicipalAreas(),
                    categoriesActions.getAvailableDistancesDomain(),
                    typeOfOwnershipsActions.getAvailable(),
                    categoriesActions.getAvailableLandCategories(),
                    categoriesActions.getAvailableIndustries(),
                    categoriesActions.getAvailableLandTenures(),
                    categoriesActions.getAvailableAreaDomain(),
                    categoriesActions.getAllCategories(),
                    categoriesActions.getAvailableObjectStates(),
                ]),
            );

            if (
                Array.isArray(distanceToNNDomain) &&
                distanceToNNDomain[1] <= distanceToNNDomain[0]
            ) {
                distanceToNNDomain[1] = distanceToNNDomain[0] + 1;
            }
            if (Array.isArray(areaDomain) && areaDomain[1] <= areaDomain[0]) {
                areaDomain[1] = areaDomain[0] + 1;
            }
            let distanceToNN = this.state.distanceToNN;
            let distanceToNNMin = distanceToNNDomain[0];
            let distanceToNNMax = distanceToNNDomain[1];
            distanceToNN.availableMin = distanceToNNDomain[0];
            distanceToNN.availableMax = distanceToNNDomain[1];
            distanceToNN.domain = Array.from(distanceToNNDomain);
            distanceToNN.values = Array.from(distanceToNNDomain);

            let area = this.state.area;
            let areaMin = areaDomain[0];
            let areaMax = areaDomain[1];
            area.availableMin = areaDomain[0];
            area.availableMax = areaDomain[1];
            area.domain = Array.from(areaDomain);
            area.values = Array.from(areaDomain).map((item) => String(item));
            area.finalValues = Array.from(areaDomain).map((item) => String(item));

            this.setState(
                {
                    distanceToNNMin: distanceToNNMin,
                    distanceToNNMax: distanceToNNMax,
                    distanceToNN: distanceToNN,

                    areaMax: areaMax,
                    areaMin: areaMin,
                    area: area,
                    availableMunicipalAreas: municipalAreas.map((item) => ({
                        name: item.title,
                        value: item.id,
                    })),
                    availableTypeOfOwnership: typeOfOwnerships.items.map((item) => ({
                        name: item.title,
                        value: item._id,
                    })),
                    availableLandCategories: landCategories.map((item) => ({
                        name: item.title,
                        value: item._id,
                    })),
                    availableIndustries: industries.map((item) => ({
                        name: item.title,
                        id: item._id,
                    })),
                    availableLandTenures: landTenures.map((item) => ({
                        name: item.title,
                        id: item._id,
                    })),
                    availableCategories: categories,
                    availableObjectStates: objectStates.map((item) => ({
                        name: item.title,
                        id: item.id,
                    })),
                    selectLanguage: LanguageService.getSelectLanguage()
                        ? LanguageService.getSelectLanguage()
                        : this.props?.language?.languages.filter((el) => !!el.default)[0],
                },
                () => this.updateContent(true),
            );
        } catch (error) {
            console.error('Ошибка внутри fetchSearchData:', error);
        }
    }

    onChangeSelectedObject(id) {
        // let selected = Object.assign({}, this.state.selectedObjects);
        // if (!selected[id]) {
        //     selected[id] = id;
        // } else {
        //     delete selected[id];
        // }
        // this.setState({ selectedObjects: selected });
        this.setState({
            isNotSelectedObjects: {
                ...this.state.isNotSelectedObjects,
                [id]: !this.state.isNotSelectedObjects[id],
            },
        });
    }

    onChangeDistanceToNNHandler = (numbers) => {
        let distanceToNN = this.state.distanceToNN;
        distanceToNN.values = numbers;
        this.setState({ distanceToNN }, () => this.updateContent(true));
    };

    onChangeAreaHandler = (numbers) => {
        let min = Number(numbers[0].replace(',', '.'));
        let max = Number(numbers[1].replace(',', '.'));
        if (isNaN(min) || isNaN(max)) {
            return;
        }

        let area = this.state.area;
        area.values = [numbers[0], numbers[1]];
        area.finalValues = [min, max];
        this.setState({ area }, () => this.updateContent(true));
    };
    _searchString;

    getLandCategoriesBySearchString(searchString) {
        this._searchString = searchString;
        return this.state.availableLandCategories.map((item) =>
            Object.assign({}, item, { name: item.name[this.defaultLanguageValue] }),
        ); //.filter(item => item.name.includes(searchString));
    }

    uploadObjectsFromExcel = (e) => {
        const file = e.target.files.length ? e.target.files[0] : null;
        if (!file) {
            return;
        }

        if (!this.resolvedFileTypes.includes(file.type)) {
            const items = file.name.split('.');
            const type = items[items.length - 1];
            this.showError(`Файл с расширением ${type} загрузить нельзя`);
        }

        const reader = new FileReader();
        reader.onload = async (e) => {
            const buffer = e.target.result;
            const objectDownloadUploadService = new ObjectsDownloadUploadService();
            const objects = objectDownloadUploadService.getObjectsFromExcel(
                buffer,
                this.state.availableMunicipalAreas.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.value,
                })),
                this.state.availableIndustries.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.id,
                })),
                this.state.availableTypeOfOwnership.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.value,
                })),
                this.state.availableLandCategories.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.value,
                })),
                this.state.availableLandTenures.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.id,
                })),
                this.state.availableCategories.map((category) => ({
                    name: LanguageService.getItemBySelectLanguage(category.name),
                    value: category.id,
                })),
                this.state.types.map((type) => ({
                    name: LanguageService.getItemBySelectLanguage(type),
                    value: type.value,
                })),
                this.state.statuses,
                this.state.availableObjectStates.map((item) => ({
                    name: LanguageService.getItemBySelectLanguage(item.name),
                    value: item.id,
                })),
            );

            async function uploadObjects(objects) {
                let maxObjectsOnceUpload = 10;
                let objectsForUpload = [];
                let i = 0;

                for (const object of objects) {
                    let newObject = Object.assign({}, object);
                    newObject.category = object.categoryId;
                    delete newObject.categoryId;

                    objectsForUpload.push(newObject);
                    i++;

                    if (objectsForUpload.length === maxObjectsOnceUpload || i === objects.length) {
                        await objectActions.upload(objectsForUpload);
                        objectsForUpload = [];
                    }
                }
            }

            this.promiseWithLoading(uploadObjects(objects))
                .then(() => {
                    window.location.reload();
                })
                // eslint-disable-next-line no-console
                .catch((error) => console.log(error));
        };

        reader.onerror = (error) => {
            // eslint-disable-next-line no-console
            console.log(error);
        };
        reader.readAsBinaryString(file);
    };

    syncObjectCoords = async () => {
        const finalObjects = {
            'ecfe3091-2798-4b4c-a4c2-68e0bec59da7': 'POLYGON',
            '1f9923cf-b478-456a-8d5d-d5a497370fe8': 'POLYGON',
            '8ede51ef-5ae9-4c55-b78b-3e8f520f911f': 'POINT',
            'f6612e1f-705a-4b96-aeed-f412bd88f583': 'POINT',
            '5dcb21da-a77b-482f-a85e-a567b8a1825e': 'POLYGON',
            'a2464bb0-13af-4140-beb2-91d51eb0a3bc': 'POLYGON',
            'f5af4e83-f108-46db-95bc-cac989ee66d3': 'POLYGON',
            '45b7e379-a181-4da2-9ef3-69dc61b2a12f': 'POLYGON',
            '083366f6-e3a7-4cd0-8a17-6f25c8019fa6': 'POLYGON',
            '924709e2-8079-454f-a992-7b464f4a95be': 'POLYGON',
            'e0454e16-815f-43be-99ca-24e2e582e598': 'POLYGON',
            '10c0f874-dd08-4dd5-b3c7-e6b6198478d7': 'POLYGON',
            '310177b3-3fab-4f48-a862-c2c7ce70f472': 'POLYGON',
            '92c256c4-d768-42f2-b9e2-6d7ced17a100': 'POLYGON',
            '04159179-fa4d-4e24-85f4-498e78c6aa6f': 'POLYGON',
            '464b065e-3136-45b8-bdf7-da263f0a97ad': 'POLYGON',
            '0c2e6c18-8137-4e1d-98c7-fdde3b9903b7': 'POLYGON',
            '014cc040-ad5a-4a63-b9e4-a0a2fdf0a3e7': 'POLYGON',
            '56c411b6-9b04-4d6e-af33-e2f587ea3ee5': 'POINT',
            '659b3e6c-69a3-41e6-a20e-0a6be56b69ff': 'POLYGON',
            '235fe885-503a-4349-9ef3-45414cb959c7': 'POLYGON',
            '0bad8416-7170-4aa8-8982-c5b81c7229d0': 'POLYGON',
            '81444717-dfdb-4ba3-acb9-7314a659cf66': 'POLYGON',
            'cfb95658-84e3-467c-a124-ff9a0b8d1c7f': 'POLYGON',
            'c1801dbc-9af0-4da5-b2f9-e3c07224c4c7': 'POLYGON',
            '84c98814-bc47-446a-a55e-7c4c097d637a': 'POLYGON',
            'f2119b39-356e-4b6a-a74b-4118276513fe': 'POLYGON',
            '09e09fb7-af96-430a-8f95-128fc1709409': 'POLYGON',
            '4ce6fc64-10d0-4cb9-a290-d74ab1f67b2a': 'POLYGON',
            'd4a79766-0597-4e20-a535-1a36f952aac8': 'POLYGON',
            '41a73a3d-c2f1-4f40-950e-f8a9417775cb': 'POLYGON',
            '96107a3f-62fe-419b-bac6-04d87263a23a': 'POLYGON',
            'b275ef1c-baaa-4a20-8838-35a11d54593d': 'POLYGON',
            'aba12697-f60a-42ad-9b6d-cd52ef4df3e2': 'POLYGON',
            'bc1bfaa3-16f5-49f9-a837-43b8f3eb0016': 'POINT',
            '85254d62-d408-4671-b90d-d3f3a4e6302e': 'POLYGON',
            '91c3ccee-3d4a-4f52-92a6-932c5d9f4967': 'POLYGON',
            '3cfe8be5-23ab-47c2-aaca-64e63e4c8d8f': 'POLYGON',
            'f131c185-fa89-484f-b33b-f3bc1031deed': 'POLYGON',
            '158540c1-36a5-43f2-85c6-58a3d9ea1c4d': 'POLYGON',
            '426a7966-2589-48b1-9130-5c36bfc6a0b2': 'POLYGON',
            '8380f3bc-e363-499a-b957-64a382a00989': 'POLYGON',
            'b50084de-fa81-43a3-b351-2500977550a3': 'POLYGON',
            'ad86ff70-fa6b-405c-97c4-b779c42cd704': 'POLYGON',
            '61bcdd5d-5495-4e31-9dce-b009383b10ca': 'POLYGON',
            'ba58fc5b-4682-4b11-9bc0-8c6022e4ed0e': 'POLYGON',
            '0760b0a1-1873-48ca-829b-2744530c70c5': 'POLYGON',
            'e108cb07-7fa1-41f1-931e-4013696a2d26': 'POLYGON',
            '9cee827f-3916-4417-b4b5-070f88dbff66': 'POLYGON',
            '3f593658-244d-4d7d-bbf2-7f0f4ff4d7b5': 'POLYGON',
            '507ade24-62bd-4b42-88c8-b3ac124001d4': 'POLYGON',
            '8e5d80f3-21c5-40e8-aa2d-6059c8eda1ef': 'POLYGON',
            'c11bca5c-7cbe-4638-891e-02f16ffef71e': 'POLYGON',
            '1100e000-9065-4297-945a-577a5dd2aa9e': 'POLYGON',
            'ff6a7347-37e9-4e75-9001-17bc384c2752': 'POLYGON',
            'dade5d08-8cc3-4d5c-b0a7-a05be8aeff91': 'POLYGON',
            '19d1adda-0668-4e50-b5ed-cacf57d60897': 'POLYGON',
            '64a1a051-d144-472f-bf8b-3d2ac39cd0e7': 'POLYGON',
            'db3030e5-cc31-4b28-82be-a9a8bca8ec57': 'POLYGON',
            '5a1da4a2-59a2-4d2c-9982-6804257c8520': 'POLYGON',
            '485904c7-cc22-4494-87cf-f4baa379b3f1': 'POLYGON',
            'ff99e73d-bdb7-4a83-8bb1-0e354db173b8': 'POLYGON',
            '347a1135-c3f2-49a0-a968-c601d07434de': 'POLYGON',
            '8fdf066f-baeb-43c4-a7fd-0f09fef1e6cd': 'POLYGON',
            '580dd02c-e614-41cb-881e-519702bf9186': 'POLYGON',
            '5f8fd145-4c17-4a74-81a4-517b1b216830': 'POLYGON',
            'b222be2c-8e37-4966-aff5-0be399e5362b': 'POLYGON',
            'fc5a97e1-103c-4599-9fbe-30aefab87efe': 'POINT',
            '02ea243c-54ac-45a7-a65b-f23bc1b5285c': 'POINT',
            '5e5f4132-b10f-4c1d-9754-89bbdd7c373d': 'POLYGON',
            '8cbe70bd-169b-4ed5-a657-1de28bbb9a8e': 'POLYGON',
            'b29ed770-f769-4ddb-9045-e259326d3730': 'POLYGON',
            'f6dc2cd8-33fb-48b6-af07-61f5af2c686e': 'POLYGON',
            'bf427ce2-8cc3-4cab-88ca-f6b217e6b8ed': 'POLYGON',
            'e368dc74-41e5-4fd6-ba61-bf4e6dfd8c20': 'POLYGON',
            '9bddc71e-a98c-4bb8-810e-1033cd22a375': 'POLYGON',
            '0cad9892-9f82-4ea7-ac2d-aa4671fe0c28': 'POLYGON',
            '97b33bdd-bc07-4889-b176-b7f124715d17': 'POLYGON',
            '94196666-b406-41a8-ac3e-a00a252e8f1e': 'POLYGON',
            'e5833a82-6801-4b83-8461-64af3380f0fb': 'POLYGON',
            '6ba2faa3-5c9b-4508-811e-847c0e165848': 'POLYGON',
            'd5625912-5fe5-4130-a8a0-c10df0ca5a76': 'POLYGON',
            '68412602-17e5-4992-98af-a56ae16ed798': 'POLYGON',
            '6b0a28f8-ac7d-4076-96a8-a968461db91f': 'POLYGON',
            '8b7dd247-2cd9-4b57-80c3-e4041f680b71': 'POLYGON',
            '72131a21-19d0-492b-a71a-8df7f5ad49bd': 'POLYGON',
            '19705f4e-e36f-4ac7-a37f-4f38228c9eab': 'POLYGON',
            '57da15b5-249e-47b1-a398-a989fc97a611': 'POLYGON',
            'ff17b1b0-c6cc-44ad-b713-937c8d428849': 'POLYGON',
            'a7bd6c63-8e6a-4155-9891-a07c94b4137f': 'POLYGON',
            '4d26ef20-a640-4af1-a77b-747f12d36807': 'POLYGON',
            '17692abb-36fd-4c69-99e6-2ce274a9c5b0': 'POLYGON',
            '77337fe4-7d37-4df6-893e-8d0a51958233': 'POLYGON',
            '68434205-5990-41dc-8913-9a4022b42d7b': 'POLYGON',
            'cb23e6a1-1c32-4c2e-bfce-c044cc8666cd': 'POLYGON',
            '6cf227fb-7ac6-4dcf-a4a7-880a65c7033b': 'POLYGON',
            '808ef5c1-e535-4d9e-8b4e-af53219ec3cd': 'POLYGON',
            '82533e6e-1cde-402c-a713-87d2f171751c': 'POLYGON',
            'ec1901fa-13d4-4934-a364-5cea2a6a53af': 'POLYGON',
            '2afbbd7a-34de-4fd0-b58a-ad802c749772': 'POLYGON',
            '6540adcc-a015-4522-8f25-1f08d43aa0c8': 'POLYGON',
            '3a5e01a0-e584-49a8-838f-79d389c80d13': 'POLYGON',
            '2c1fd3fb-6610-4777-ab4d-82934310d198': 'POLYGON',
            '388c8a2e-6355-40dd-b10c-96abae380466': 'POLYGON',
            '8d97ff17-f7f5-4b77-a93c-a91c9cd7e95e': 'POLYGON',
            '8a24fd32-6981-41af-bd25-d3bd51755f80': 'POLYGON',
            '0a81995a-8896-4293-8465-c48c53148cba': 'POLYGON',
            '428efbdd-7236-4c04-9058-1b806a87ba6a': 'POLYGON',
            '46b3b9fa-1c68-46ec-9876-07eb85bb1ec8': 'POLYGON',
            'dc61389d-fb9f-407b-9058-fb398b2073a0': 'POLYGON',
            '00dfebfd-2db4-46d5-9549-689ade03615d': 'POLYGON',
            '1cd1d844-59c7-4e95-ae89-f2dcd7681b0f': 'POLYGON',
            '31294b94-9698-4d6b-b2d9-1df712a37b88': 'POLYGON',
            '4b230c00-0b38-48c6-b0ff-97af44b6a164': 'POLYGON',
            '778c190c-b542-4141-8564-50c2cf7f7236': 'POLYGON',
            '234b8053-fefe-46b7-9a16-da485bbadffd': 'POLYGON',
            'b837be5a-83c8-456f-b082-2fca0baa38c4': 'POLYGON',
            '613add15-d2ae-46a2-8712-101e6b702549': 'POLYGON',
            '1b3be903-520c-4852-89b3-5d025c712d81': 'POLYGON',
            '19af0948-76a5-4542-b1ad-7180ac940030': 'POINT',
            'b6ca8719-6e55-42a1-8a5d-bdff90a696ed': 'POLYGON',
            '5ea1b1ef-22aa-4f87-8430-63e9554d1aa1': 'POLYGON',
            '3aa54e6d-b29a-4425-a8b6-e1c07b3b39b8': 'POLYGON',
            'c47434ad-2046-4fea-bbfe-403c90160a2a': 'POLYGON',
            '7623c86f-e4e1-46e0-86ba-478a07179046': 'POLYGON',
            'ab69596d-13ca-4108-b236-27abd4312f89': 'POLYGON',
            'ef2c1e20-491a-4fcb-bdb8-a56d3f81cd5f': 'POLYGON',
            'a44e053a-b6ab-4356-aee8-2bf4895bc17e': 'POLYGON',
            'ba53807b-4bf9-4820-a79d-f51fc4cc497e': 'POLYGON',
            'e359de34-cddf-429b-a640-da18702588a3': 'POLYGON',
            '641d338a-ec5d-4371-8701-e9e9b990b250': 'POLYGON',
            '3d7f0602-9745-42fd-904b-1775af21c054': 'POLYGON',
            '46b2835b-6454-48dd-8416-a4823453018b': 'POLYGON',
            '5eed721f-e88e-4984-8fb3-ef49c13b51e8': 'POLYGON',
            '8a7742c7-ab12-45db-9301-e992e7765960': 'POLYGON',
            '9a382c65-ca5a-44e6-a41c-5aa464a2e00f': 'POLYGON',
            '8a7c78e4-b29e-4648-b547-dee1a8792442': 'POLYGON',
            '06854ad3-3394-4ad3-8eef-bff50116010e': 'POLYGON',
            'aba74d01-f71e-48e9-9df0-2e2bd4d8f1b2': 'POLYGON',
            'de121c0c-6c85-447d-9bea-e852cf438833': 'POLYGON',
            'da8a3580-8283-4478-aeae-929d965e5bfa': 'POLYGON',
            '20c4abd9-5203-4ebb-96ed-d6093c8b0960': 'POLYGON',
            '3ace219d-d126-428f-b1b3-2b05cfaaa6a2': 'POLYGON',
            '61b33050-4e2f-4a14-bc06-df030d52b9a4': 'POLYGON',
            '0dd66cb1-d398-4add-803f-32e4ef8d3e77': 'POLYGON',
            'd362eb00-2a0d-41a8-96fe-b41c1e85bb63': 'POLYGON',
            '284c3d71-48e2-4034-ba8c-0559c6f0f2a0': 'POLYGON',
            '9990fc34-6858-4cb4-a5c9-05a33012470e': 'POLYGON',
            'a13b01f9-5e51-48aa-9be1-9e5d546b2ed6': 'POLYGON',
            '1d162247-128c-460f-81e2-95332c21a3f5': 'POLYGON',
            '2a225580-2ad2-4412-8f97-71801eca88f3': 'POLYGON',
            'd6a0555c-933e-46b0-b14c-d4857eb7f7ef': 'POLYGON',
            '934de17f-a241-49e4-a683-ace1edd3bd3c': 'POLYGON',
            'a3fae69f-36d7-484d-bc13-184ba8f77ac0': 'POLYGON',
            '8d36e887-07ae-4476-abc8-fb6a94e7bab4': 'POLYGON',
            'a1a1054f-cd3b-4e19-8ac6-76e8dc624b8f': 'POLYGON',
            'f77e7fdc-55c3-49cd-ba39-d14c527df62c': 'POLYGON',
            '7b5c5de4-9975-4f57-886e-bae4321df8a5': 'POLYGON',
            'a0852abb-8754-4188-866c-2535410da630': 'POLYGON',
            '505a27d5-c334-4b66-a88d-ecae6c0454eb': 'POLYGON',
            '11b282d4-3184-452d-a4d3-9732f1d56159': 'POLYGON',
            'b6dfa659-b16d-4372-aa8b-78816992d275': 'POLYGON',
            'fe523dfc-986c-4b73-8f89-194b23ba5732': 'POLYGON',
            '0af848d3-5545-43f5-8053-ebe8a4e3863a': 'POLYGON',
            '6374eda6-397c-46c9-98e3-d8ad899797b0': 'POLYGON',
            'e045cea6-4444-47c0-af12-bf50b7427633': 'POINT',
            '60d2004d-259c-4dd8-a4a4-39d65e761360': 'POLYGON',
            '95487f9d-a529-4fa6-a850-3295e198e81f': 'POLYGON',
            'a6fae5a2-0d4e-4a31-9aac-3feedc2eff0f': 'POLYGON',
            '86207243-56b8-40e4-a011-c94ea18f13b4': 'POLYGON',
            '5efec36b-9bcc-4a83-b944-8800867bbf67': 'POLYGON',
            'f66f6dcc-7aca-4717-a820-03b2be9c861e': 'POLYGON',
            '40125fde-640f-4aae-9d15-d84eb777a952': 'POLYGON',
            '7be9965a-1e71-45db-baa9-771ec39d3494': 'POLYGON',
            '669a3d31-f18d-4106-bdf7-d84df77699ae': 'POLYGON',
            'f65224bf-de71-4eef-9bfe-e922c5b8c9c7': 'POLYGON',
            'ab4db817-8bb0-40ed-927d-7b4d9f51c453': 'POLYGON',
            'fba0574c-c469-44b6-bd6f-08673dd20d5d': 'POLYGON',
            '060064cf-742c-4200-8a08-a9b72b36b0f8': 'POLYGON',
            '74b1f9fb-7a7c-420b-9296-13b87713fb8e': 'POLYGON',
            'c4fd4c36-115d-4791-b960-03dc94920434': 'POLYGON',
            'a9a1f963-144a-4528-87ed-b6d05e01976f': 'POLYGON',
            'aa71f283-2c9e-4126-b8ac-f156fb936a03': 'POLYGON',
            '2d67569a-e4ab-4893-82fc-c75a073275b4': 'POLYGON',
            '4412a64e-d45b-42ba-a265-c3edcb1bea02': 'POLYGON',
            '18907158-c24b-433d-b4ed-d966841464ce': 'POLYGON',
            'e720574f-74fd-4f83-8c9b-a6db30bee113': 'POLYGON',
            '58f19710-4361-4466-bec6-ca73c945d3f8': 'POLYGON',
            '56081ff1-7381-46cf-b701-2dce5da8cebf': 'POLYGON',
            'ecda2685-905d-43ce-94be-ed39c09eb1cb': 'POLYGON',
            '43fc240b-32e9-4f14-b33c-56cb8536fd5e': 'POLYGON',
            '055a7601-2415-42cd-b07d-6050073fe554': 'POLYGON',
            '6e1a383a-406c-4552-b3a4-7925630508f0': 'POLYGON',
            'e5d79532-bb2e-4fc4-8399-ff6fae256fe9': 'POLYGON',
            '63ea39a9-bb20-4aa4-8e74-bda90de4293c': 'POLYGON',
            'f0adf7dc-8bf2-459b-8950-7df5b7f0d65b': 'POINT',
            '730c24cd-e070-4857-8f79-902f0ef32e7d': 'POLYGON',
            'e23b29a8-0020-4666-b988-0bf3ae5eca63': 'POLYGON',
            '21c34aef-ffc9-4c20-a0d6-410d8c5f664e': 'POLYGON',
            'a69a33db-0e23-4c54-9c26-ed7cda7e4909': 'POLYGON',
            'e68b3e97-915b-4564-b184-831d444c8336': 'POLYGON',
            '77dd6c03-4840-4471-b832-1aee7a111263': 'POLYGON',
            'a5fdcf72-a8cf-442c-9f0d-6f8613b481ac': 'POLYGON',
            '34efb540-ab42-4e37-aa77-f22bc3d0c050': 'POLYGON',
            'c1a88450-2fdf-48b0-9eb3-fd37e721a7b6': 'POLYGON',
            'f7f60c34-3e18-45b8-bc7a-9b2bf2520a2b': 'POLYGON',
            '3decda38-6c98-469a-802d-fcd598ceb01a': 'POLYGON',
            '1a73cbd7-e421-4628-9cdf-a2c22c54a248': 'POLYGON',
            '9743b3c6-568e-4e9f-860f-cd4766dd2b27': 'POLYGON',
            'fb7aebdb-2bfa-4992-9dbd-cf65da7b9b99': 'POLYGON',
            'a112d8bb-e378-443d-a126-97dc422199a4': 'POLYGON',
            'c70ec5de-bcb0-44ed-9c69-0fe13c9c71af': 'POLYGON',
            '3fd38b97-810e-4baf-8190-98412755e28d': 'POLYGON',
            '62214d1f-de49-4bdf-8c59-7a21d1b3c895': 'POLYGON',
            'ccfdf9e7-96e7-4b85-8064-23582b4f18c9': 'POLYGON',
            '39e2dc40-5aac-4089-97ce-029096bf2e1a': 'POLYGON',
            '210b0104-59b9-4a6b-a71b-9a213159e54a': 'POLYGON',
            'd8ed4ddd-b49f-44ca-b673-2f455b278916': 'POLYGON',
            '14ddf016-15f5-4ab4-9da1-827bacf9bddb': 'POLYGON',
            '36ea741c-273a-4f8f-8966-bd5b67a35baa': 'POLYGON',
            'b38ed3ab-3a2e-4215-94c4-19ea7cfd8104': 'POLYGON',
            '18a0f26c-adbd-4ce2-acf2-14e8a0245fd5': 'POLYGON',
            '4749f249-b87b-4384-b9ee-678a1e9d7396': 'POLYGON',
            'ee7b42de-06ee-4349-a56f-f7729e9f2fb3': 'POLYGON',
            '4e6e28cf-a768-4282-ae87-2740b449cdb0': 'POLYGON',
            '72a6d9e1-e2a9-412d-94f5-1cf0b9963ad8': 'POLYGON',
            'd28769e2-e51a-443b-b27f-cd0214cd0f82': 'POLYGON',
            'acf03c7e-bef0-44f5-b497-5ffcde8b21c3': 'POLYGON',
            'ea091831-ef82-4556-9dc9-f5fc11fb9a75': 'POLYGON',
            '10c8c87c-8e39-4f49-8bd5-1930c2e25555': 'POLYGON',
            '7b147a6e-0e6b-4e8e-b515-6e75cd904a67': 'POLYGON',
            'bee0a02d-b594-4562-a9f9-fc3ddff0d2d4': 'POLYGON',
            'e2589eb2-76c3-4ef6-ab64-5b52696d54f4': 'POLYGON',
            'f68ff14c-cbb7-4774-b455-4b471b643df4': 'POLYGON',
            '25f3b194-fa94-4db8-b676-d484167ced99': 'POLYGON',
            '3c6b2d76-483b-4416-a5d4-fa3da27897c2': 'POLYGON',
            'd72c1460-f3f9-4d10-afe9-1589cea94a7b': 'POLYGON',
            'e0f36346-5bab-4583-89b5-e36ea5ef25fe': 'POLYGON',
            'f7093ccf-ff86-49f9-8266-c552d70123d6': 'POLYGON',
            '58bfcf7e-c580-474d-bd02-5ef09d4629f4': 'POLYGON',
            'fcf25728-67f1-4576-b278-27f321a54345': 'POLYGON',
            'ee3d30c5-799e-4e1d-b821-d994240c03f9': 'POLYGON',
            '1a07bcaa-8149-49c5-9d45-2787752526c6': 'POLYGON',
            '47a46ae7-6327-4ad1-9133-a0069292c536': 'POLYGON',
            'c986cfdc-48dc-48a8-8d86-919e2e9cbf7b': 'POLYGON',
            '4e9e17d2-e6cf-40b8-a20a-6861b4a64fdf': 'POLYGON',
            '74129cc3-4354-4025-bda3-b64238ced879': 'POLYGON',
            '0f1a5793-82be-4b36-a6e6-35ec87b9fa55': 'POLYGON',
            'f9cd9f6a-5aa8-454f-9571-194eeb5b4239': 'POLYGON',
            'a188ee31-4e8d-42ed-b4af-1533d52f8e30': 'POLYGON',
            'bd36cfc6-8b33-4e57-a0db-2383c0297bd5': 'POLYGON',
            '1dbe088f-e687-49c8-ab44-7358dbfbe6e7': 'POLYGON',
            'd7d304d6-e9b0-4ab3-8470-734ac556babc': 'POLYGON',
            '33f786e0-a341-4929-a5ba-095b958474a9': 'POLYGON',
            '7dd7051a-1f0c-42b0-8180-68187dc471f4': 'POLYGON',
            '89bfb1d1-e03e-414d-8e2c-9dce37173811': 'POLYGON',
            'eb566381-d945-40c3-a7a7-9a715e72aa9e': 'POLYGON',
            '0f73e2b8-d7df-43a8-80fd-60b7678ad9f0': 'POLYGON',
            '01d00b69-c9fe-42fd-8082-e766eb106cfb': 'POLYGON',
            'd660cd2a-5286-41a6-84bd-fdd4b26299e8': 'POLYGON',
            'ea017395-d2e3-4246-8661-063ffdbe3367': 'POLYGON',
            '59c9ac38-2ff9-4016-bd88-a601d0e507d7': 'POLYGON',
            'de82aa78-7150-40b6-b193-21a1369490a3': 'POLYGON',
            '37c4ee3e-9384-4301-8794-63f5d07610e8': 'POLYGON',
            '8b80dfdd-9dde-4999-9e6e-b44d4d9b10f9': 'POLYGON',
            '408b10c5-cc81-4f53-a57e-9a6b6432a4ba': 'POLYGON',
            'e4794299-8b1f-4c30-92f3-11393c6da6e3': 'POLYGON',
            '94e0c4b4-8c2c-4f34-b26f-6dcba838898f': 'POLYGON',
            'fce90e91-60e4-45fa-aff3-5842a548400c': 'POLYGON',
            '13b1424d-4061-4b75-b29a-20e4f4ad45c4': 'POLYGON',
            '05fdaafc-f9eb-465e-b91d-2ded2c00d3de': 'POLYGON',
            '3ef90cbc-8208-40a0-9cfc-fa32c71faf1b': 'POLYGON',
            '310f5e8b-df63-4c17-9bfe-4512758926fc': 'POLYGON',
            '01166988-99c2-4459-b6b7-2406df0ae1af': 'POLYGON',
            '1d149b85-0f9d-4bac-ae8a-20fd2c085fc8': 'POLYGON',
            '8f9fc432-b357-4db0-801a-d15c6ac2e2dc': 'POLYGON',
            '00bcf962-40a3-424b-a9ea-3ea97fc33f1b': 'POLYGON',
            'b630f43c-3eaf-4af3-8d05-830e4c7c6c7f': 'POLYGON',
            '3ebd6d0f-7026-4c5c-9ab6-b245c9423fcf': 'POLYGON',
            '9b890991-ef23-47e9-833b-08429dbd3d6c': 'POLYGON',
            'f48b6088-e9da-4113-95f3-a89230423b01': 'POLYGON',
            'c3a64811-5f5c-4ebd-af57-a7a7fa9d6517': 'POLYGON',
            '3d3c26ea-90e9-46f7-99f3-c8fb8890064e': 'POLYGON',
            '7a017344-ea79-4e6f-bf49-15e4cefc0835': 'POLYGON',
            'c7cb171a-c849-4d8a-a14a-579aaf823403': 'POLYGON',
            'b2c183d5-9793-4b67-8258-fedc5bb4c7b7': 'POLYGON',
            '9822da86-6d35-4d3e-b473-7060c9a2d901': 'POLYGON',
            '42db60c0-cc1b-4632-892f-8a0b8a7f7b55': 'POLYGON',
            'dcb31366-afef-4950-96ae-6d7ff32bd593': 'POLYGON',
            '5b82bc67-aca1-4383-bcd7-2a4f7af561ab': 'POLYGON',
            '09f5ca37-bceb-42f2-9b23-a01ef5a550f7': 'POLYGON',
            'a2bbe65a-aabb-44cb-a104-a1683643fbd3': 'POLYGON',
            '97a5bb01-db52-4f65-9f73-f28da3400baf': 'POLYGON',
            '7198a2e5-dfbd-48e3-8bcc-a08a68d17902': 'POLYGON',
            'bda33632-e7a4-4858-91d3-cfa66ccc9e83': 'POLYGON',
            '18170c8f-b9f9-41b3-b03f-5b7973cf01e4': 'POLYGON',
            'ba68e91b-d483-4f8a-abfd-f648caa258e9': 'POLYGON',
            '9bfcff89-8db2-46f9-8c7a-db8f0120e15d': 'POLYGON',
            '585f55a8-5e3c-4c46-b768-3cd2e265a22d': 'POINT',
            '3b5c93bf-61e2-46dc-9d50-9f316fe5fb79': 'POLYGON',
            '7ca3fa4d-ae1a-4333-a37f-0e4957f990f7': 'POLYGON',
            '4d2fe8f8-d9ef-4231-bf7a-ae0645bef4e0': 'POLYGON',
            '8c0968eb-95e0-4b94-9347-cfc1e2cbcaa6': 'POLYGON',
            '7892b6ef-81ff-4e05-a593-8ca264db2d7c': 'POLYGON',
            '91381cc5-2fe9-4b02-a827-8a004a3ff755': 'POLYGON',
            'cff6d230-8edd-4f11-b0a9-bb96ac55e643': 'POLYGON',
            '5a34b8be-f5da-4dab-a1d1-99e101933971': 'POLYGON',
            '7c88d07e-9cb4-43cf-86b0-975b6c8494c6': 'POLYGON',
            '35e3944d-3c2c-4625-beb6-fe145a304f7e': 'POLYGON',
            '5b77dd4e-fd70-49db-9b0f-c6f8babd8539': 'POLYGON',
            'bcc3c2f3-2f4a-4283-a355-4e04c0fef087': 'POLYGON',
            '944979a3-fd11-492c-a661-614b2d3de546': 'POLYGON',
            '61645312-e106-463f-b708-f8037a4f0e47': 'POLYGON',
            '4b136590-1f7c-46d0-84e4-fdc172df4208': 'POLYGON',
            'a19945bd-d5c5-4422-bd63-f5e9758cc66f': 'POLYGON',
            '4108dcb0-c89a-439d-8b2f-ad42bf3b16ab': 'POLYGON',
            'd6b2c107-3b48-4f94-a821-452578b09bdb': 'POLYGON',
            'dd8e2033-02dd-4036-86c5-745267b19591': 'POLYGON',
            '8c07eec4-d235-439e-b5dc-2b922debe442': 'POLYGON',
            '6e9fb3a2-b6be-429d-a9cc-b8be8438fef8': 'POLYGON',
            '2b698955-92a1-4001-8e9d-42f468df4e86': 'POLYGON',
            '14d3aa41-485f-4c3f-9445-5ec1dd284d33': 'POLYGON',
            'a8624f6b-3aaa-4fa8-89d9-d543d549867d': 'POLYGON',
            'cffcf3b7-49c8-412e-aef8-bda2db7ee244': 'POLYGON',
            '560a5128-7482-47a7-beeb-15d8a104efdd': 'POLYGON',
            'fe29b0f4-ad3c-4ff6-ae72-45e050a86f96': 'POLYGON',
            'a6a2b363-d62a-4cc8-828f-03c04f6bf292': 'POLYGON',
            'ce774364-c9ee-49d4-bb9f-83f6f25f3c88': 'POLYGON',
            '4581c6b7-7acc-4ab6-bba3-c9d31017e3d9': 'POLYGON',
            '6d3d06ea-bb91-480c-84bb-3d1095c26470': 'POLYGON',
            '37a8d8b7-de74-4bd5-bfc8-d48f0565d999': 'POLYGON',
            '3b8947ab-22ab-470b-8aa7-a27f7df2fdce': 'POLYGON',
            '91d6afa1-e7c3-4739-94e0-f0b4e0dbb538': 'POLYGON',
            '0d07cb7b-b20a-4aa7-b746-be17bc30f941': 'POINT',
            'a51a1c45-fb1c-4c55-9ced-e1ba6a7bedcb': 'POLYGON',
            '662a8fff-2fea-4ef2-9a94-6c9f32abe553': 'POINT',
            '5454bb6c-ed16-440b-b9bd-ee9efa3b6627': 'POLYGON',
            '34b2042d-0271-43db-be1e-d6da1b53a29d': 'POLYGON',
            '0d8c2ce0-174a-4cd0-b71a-84b9953651a1': 'POLYGON',
            '64af7e2a-851c-4870-b388-d3ea078ab2b8': 'POINT',
            'c3354956-5154-48bb-8494-aac1417b6df6': 'POLYGON',
            'cfa246c1-0421-438a-8570-893ff283a0f9': 'POLYGON',
            '08ef4c73-4ce7-4971-b03f-c87cf4f673b9': 'POLYGON',
            '7d754866-f5e6-4d06-b32e-a3d62c3bde00': 'POLYGON',
            'f03fb4be-000a-4011-bed6-309e04bba29b': 'POLYGON',
            '92e9df3b-0d58-4504-999b-bde19235b38f': 'POLYGON',
            '2f444fb2-b2ee-4526-bc8b-cf943c9f67d8': 'POLYGON',
            '7d9336f8-d2d4-469e-9a32-dc78ab965676': 'POLYGON',
            '0c9e462e-3af1-4281-a9e5-fc76b9158a77': 'POLYGON',
            '784cf701-ede9-44f7-a792-f816e2fb47aa': 'POLYGON',
            '95b3cfb2-aad4-4d3c-8410-8a42909f00cc': 'POLYGON',
            'b46d88e1-778e-42cd-92e5-fcd279045de9': 'POLYGON',
            'd497ffb1-c34a-4e95-ad8d-82df50d49096': 'POLYGON',
            '4e496fbb-3402-4e37-a5e2-926a6c6866ac': 'POLYGON',
            '7082066e-629c-4199-b7b8-064368122089': 'POLYGON',
            'cc634700-d035-4815-b545-6aef6653e1ec': 'POLYGON',
            '3946039f-824d-4e66-9664-1b9f50308787': 'POLYGON',
            '32cde3a1-ebca-4f72-ac4b-c000a385a931': 'POLYGON',
            '93d6b318-e5fb-4c63-b2c8-971d5ad54634': 'POLYGON',
            '65314b05-12f2-4bfb-abcf-498a41da8280': 'POLYGON',
            '1b97047a-aeaa-4d97-aa4c-5e4bfc1b474d': 'POLYGON',
            'b5e684c7-4956-4985-b90b-dcd9b571ce2a': 'POLYGON',
            '33b7d9cd-0e82-4813-99c3-e0e5b159d166': 'POLYGON',
            '3d6b9076-314b-458c-853c-cffb97ccb2f9': 'POLYGON',
            'a398281b-86fc-4317-a981-71362605040c': 'POLYGON',
            'f48ca199-ca5f-4912-9c28-c735efa48be2': 'POLYGON',
            'de0a07fa-8431-46e5-89eb-326c5f1e0012': 'POLYGON',
            '02084210-4e0a-4cf9-a160-656e685069a4': 'POLYGON',
            'f134e396-4918-43a7-a04e-cd758f9bf9c1': 'POLYGON',
            'd5de39d0-42a0-4062-986c-0cfee6da8471': 'POLYGON',
            'cc3de5fa-b8f6-4ab7-9c94-5b7a69ab98f5': 'POLYGON',
            'fa45d46a-e5d4-4a33-a701-8c240e58aab8': 'POLYGON',
            '80821fe9-f817-4eb0-83fd-413a4cc7d223': 'POLYGON',
            '97a72e9a-58e3-40aa-85a8-208bd0d87fc9': 'POLYGON',
            '180fa7c3-a284-45c7-aaf2-43c313ceac10': 'POLYGON',
            '13282097-bcc0-477d-98d0-22ce54e6a7be': 'POLYGON',
            '9240a87f-76d1-4303-abd1-9a1420ad64ae': 'POLYGON',
            '3c4efb69-4fa4-48a2-b415-04cf07478bce': 'POLYGON',
            'b9af558b-bbcc-4d8b-8a9b-8e87eecc141b': 'POLYGON',
            'f45026c7-83aa-4a93-acc9-13bdbb554b9a': 'POLYGON',
            'a2839b55-40cf-47d7-9b1e-f703c60109b2': 'POLYGON',
            '28c5a5b7-5ba6-4497-80ba-c406d409900b': 'POLYGON',
            '29a2de3a-8159-455b-be2c-02f4062a2c9e': 'POLYGON',
            'a0016436-5e64-498a-be03-d75cf8a7b377': 'POLYGON',
            '4e2556a6-eb47-470b-a6e9-7dee0acd1ce0': 'POINT',
            'c92c63d5-786c-4825-86ca-dfb2ace1a120': 'POINT',
            '5bcecfa6-e630-41a1-89be-949d4fca2983': 'POINT',
            '033d7dd8-9744-49e8-982c-d95036d78bc3': 'POINT',
            'c7dc8e3e-d030-4b7d-9b76-b6e55654ad77': 'POINT',
            'c4016a2d-422c-4b9d-a050-6693d62f8cf3': 'POLYGON',
            '12384de0-3242-44e7-8dde-6d1b2d022697': 'POLYGON',
            '1b686f31-fa84-429e-84f1-c30cc4dcd583': 'POLYGON',
            '062918db-8c31-4d34-90be-c6717733b99f': 'POLYGON',
            'a3558fab-bee3-45f8-990b-71e07ad7ab95': 'POLYGON',
            '6203c1bc-30b8-46cb-96d2-19e12eb6a3bf': 'POLYGON',
            '9e6052cd-da48-4538-b991-0f893ab00822': 'POLYGON',
            '30a7c2a7-5e17-4287-98d9-d3118c1cca9e': 'POLYGON',
            'bdcdcac4-56be-4693-90f2-c5c1305a6cdf': 'POLYGON',
            '8f209241-7618-4dc8-8092-2ad40ce2039d': 'POLYGON',
            '5e7ea360-b4b9-4554-8f2d-af4d3e797bd2': 'POLYGON',
            '7f438973-9c18-443c-b564-2c20915f52e1': 'POLYGON',
            '1976a925-875a-481c-a135-d005b41897a9': 'POLYGON',
            '6c95d392-33a2-4fb7-aff1-a6a9d497f44c': 'POLYGON',
            '96fc580d-36d5-4f69-807c-0aa24462e8c7': 'POLYGON',
            '548de0b9-11f4-40c9-83ea-7c318032696c': 'POLYGON',
            '5cda0263-003e-49c7-90b5-c3640167eca0': 'POLYGON',
            'ed96481a-9d61-41c5-9af8-0f07456e8afc': 'POLYGON',
            '6846288a-2e24-42bb-a012-d313dcf8ad24': 'POLYGON',
            '8091a04a-f64b-47f8-9619-7479d74bc323': 'POLYGON',
            '3e058f73-d593-4a40-8cf5-7d6938c601c7': 'POLYGON',
            '02e8b6ef-06ff-4bcc-83b6-bf64fb62c8a1': 'POLYGON',
            'eb6e247d-1607-4110-9f7e-7e18cd1788b9': 'POLYGON',
            '87a5a04d-466a-4011-b2a6-aa6400c6e102': 'POLYGON',
            'c40c9dd1-ef7d-4b05-ad98-ce5bc3490c51': 'POLYGON',
            'bd66c21b-f22e-4a83-8ee7-b7d33d3033a6': 'POLYGON',
            'fd191a2b-579e-4a06-9583-4c7de7b6c3dc': 'POLYGON',
            '06c6032c-2b9a-4e4a-b341-e7efbcabaeb4': 'POLYGON',
            '4b153e34-3727-423c-b088-ee3ecfb43cb1': 'POLYGON',
            '644edd70-1a9f-4df5-8b97-e72e2612afcb': 'POLYGON',
            '136a2403-9994-4525-b77a-a22348947c40': 'POLYGON',
            '1dc63e29-0228-4206-8637-4908498887ac': 'POLYGON',
            '3b0dc93b-44f1-4934-86ee-e8882e7709fe': 'POLYGON',
            '595430d1-55dc-4258-a9d4-4ba3aa71314d': 'POLYGON',
            'd0231fab-5c88-4515-9bdc-76c17bba1982': 'POLYGON',
            'd9b85de2-89c0-4e65-b53b-84254058c735': 'POLYGON',
            '1a213f20-1ae0-4535-9c93-0105a0599e63': 'POLYGON',
            'ec7cfb88-2252-4649-8316-9f5f86dad031': 'POLYGON',
            'fba3e5e7-326d-46ca-9bea-e687fc3c2ccb': 'POLYGON',
            '6bbc5856-3db7-44f8-b00e-8fd8627622ff': 'POLYGON',
            'c293d53d-9aae-4efb-babf-46088111cf5c': 'POINT',
            'ed242a83-8733-417c-be70-77d358e9d110': 'POLYGON',
            'bbc27d2d-283b-4496-bb87-47e79ae31438': 'POLYGON',
            '69291564-8dc0-4e55-a6d4-4ebd7d961eec': 'POLYGON',
            '4efb007d-7c0c-4922-9fd4-89ae1fc82ad9': 'POLYGON',
            '87ec447b-b8e9-4580-98a6-3dbc66dab898': 'POLYGON',
            '5b338902-9f12-47b6-a523-9b5dc88e5d5f': 'POLYGON',
            '05f18f62-b897-4126-8beb-cac41ca626eb': 'POLYGON',
            'd0e67e15-21e2-4fd8-801d-e62ff5cc134f': 'POLYGON',
            'da491ba3-6362-454f-99c4-fd9b5ab756fb': 'POLYGON',
            '238d1269-8426-4791-987b-2150226d2ec8': 'POLYGON',
            'f9a392c4-f80c-4f05-8b4a-710f91f4a8c8': 'POLYGON',
            '0b601e51-e8c7-4bdf-a1e6-d7d905a05d1b': 'POLYGON',
            'bb364872-340c-434b-82bd-095ffb0bbb1b': 'POLYGON',
            'b2c0da60-a3cd-407f-b05e-aaabf325888a': 'POLYGON',
            '7410f5a5-6adb-4bf8-9072-29fd029ac2f9': 'POLYGON',
            'ef1fa707-f436-4625-b761-f5d75da40c8f': 'POLYGON',
            '4361b144-cfc1-4023-b3bc-4f4a48ea7763': 'POLYGON',
            '5eb11d6d-c2c1-484e-86f3-5ab02ddd8942': 'POLYGON',
            'fba616cf-c282-42b9-917c-5e30f71bd43b': 'POLYGON',
            '174a2a22-75b5-4ee8-a5d6-a515af60d4c9': 'POLYGON',
            'e65c7494-8b6d-4c42-844f-0c00fa850309': 'POLYGON',
            '5850d4a5-d555-4797-bfe3-fd841419c02e': 'POLYGON',
            '4e167554-fa57-45a3-95ec-5742649005a9': 'POLYGON',
            '31bdbac0-07f7-454b-bd29-961dd1933f9f': 'POLYGON',
            '4749a037-94fc-4ccd-b204-13a3510b7662': 'POLYGON',
            '45b656ea-aca8-4417-8c88-f84086faec79': 'POLYGON',
            '34784a69-daf2-438f-9d1e-786b47964951': 'POLYGON',
            'd2372747-31f4-4129-a2e6-8057bd9f42d0': 'POLYGON',
            '82652cb2-75dd-45f0-971b-1f31929560f3': 'POLYGON',
            '08b37984-f18b-4262-8d5f-ffd80d18d7b5': 'POLYGON',
            '9fff10e9-330a-4553-9537-e3a07ba4dafc': 'POLYGON',
            'ef7c9e1e-22cf-4098-8908-59e27a865dcd': 'POLYGON',
            '69b1af06-13d9-4e42-a531-47db66d24471': 'POLYGON',
            'c2db3ddf-fd2d-480e-8e3c-19766902c843': 'POLYGON',
            'b7b7e1f6-bf39-481d-970c-7911f871c9b1': 'POLYGON',
            '90679722-bed0-49e3-b42a-0cb7c4b29735': 'POINT',
            '0bc2664d-cdda-4956-b420-f4c81c1f646b': 'POINT',
            'b6bf3b86-babc-4a55-8c75-4c1037cfe019': 'POLYGON',
            'a239be5f-4ec6-4d5f-bdc4-5027fd2f0340': 'POLYGON',
            'c0684e23-5164-483a-bcb7-0b4a7b1dca4d': 'POLYGON',
            'cff29632-023e-4c02-b65b-b27161a0c23f': 'POLYGON',
            'cd03dda7-9bdc-4d10-bfa5-0c66b012272c': 'POLYGON',
            '85da153a-2ee5-4ad8-9fb3-491ddfd89210': 'POLYGON',
            'a6d1d059-ad23-4721-a88f-06d46acd7ea2': 'POLYGON',
            'c2b45d98-ea9d-4bba-a1b2-522e2b93a29b': 'POLYGON',
            '6f6d512b-a584-49a3-8a46-449817241c33': 'POLYGON',
            '45f48b8b-54d3-4587-b351-aeb84b4c01c2': 'POLYGON',
            'a430339b-ada5-4bf3-a52b-9ab192bfbd47': 'POLYGON',
            '7054217c-302d-4d74-b9b2-c179d75ff3bb': 'POLYGON',
            'cf9af042-f0c6-4923-801e-3e019361b6cc': 'POLYGON',
            'd7fd6ced-a63a-4279-952c-a3692433c294': 'POLYGON',
            'd2aa2c9e-e10c-4158-8796-2b5e12e07df7': 'POLYGON',
            'cb7fbdb6-39a2-4d19-8d15-0456055e3fd7': 'POLYGON',
            '8835bdb4-ab27-4c6a-a2e3-31dc891c9b03': 'POLYGON',
            '8285ddd2-cbd3-4672-b924-cc8b9f531958': 'POLYGON',
            '39180e7d-2b58-4095-a1c8-c38bd099add4': 'POLYGON',
            'c37933bc-769b-4079-9321-844aa110c884': 'POINT',
            '88117e0d-38f5-4238-8873-45696c2faad7': 'POLYGON',
            '97e2e886-4cc4-4e28-a013-45d48274a46d': 'POINT',
            '7b55209b-d8d0-401f-bbdd-ee805af091f8': 'POINT',
            '01b16016-b732-4353-bfa0-6311c5748ae8': 'POINT',
            'd9b76c6a-7d3d-4f8b-b7b9-a94f12f7b3b6': 'POINT',
            '148e3082-e79c-490c-a043-948f15d631a8': 'POINT',
            '73b74347-0a8a-4ebb-83c7-980bdfc64a51': 'POINT',
            'ec8fd3a4-3b4a-4299-9487-1668c88b12e5': 'POLYGON',
            'a2e0a590-afce-4a46-a6c5-f3612f153ca9': 'POLYGON',
            'd276b00d-01bc-4253-af37-90609d97d515': 'POLYGON',
            'fbaeb3e1-0271-48c4-8133-bbf40154195d': 'POLYGON',
            'ce6c1bc3-83a4-4048-9a68-7bb92ad240e7': 'POLYGON',
            'd256a30f-95eb-4950-ad75-527ad735b76f': 'POLYGON',
            '5e34ed9d-efa1-415d-8b28-2fba1f353a4e': 'POLYGON',
            '0adc1109-1894-4ed0-ae61-590ffe185c3c': 'POLYGON',
            '84fb6266-5370-4516-8fd8-301624c8d9ac': 'POINT',
            '17a82687-9b36-4f16-bf88-cf916d83b7da': 'POINT',
            '4e8c07dc-bd0a-48fb-b9a0-d59e0cb04538': 'POINT',
            '524caca1-eb91-4cf4-ab35-e307eb554990': 'POINT',
            '3b847302-8864-4f51-8e33-872fd5043fda': 'POINT',
            '9ad723db-b16e-452f-a5a8-9dfa2424d4db': 'POINT',
            'f3f3df0b-917f-4953-94ae-938dc84c9d1a': 'POINT',
            '05207213-9961-4ae9-8ae9-61ec7ed72496': 'POLYGON',
            '628671f4-5d17-4932-b9f5-086634784b68': 'POLYGON',
            'ea0c3952-e340-4753-aa70-16895fb64af7': 'POLYGON',
            'eb141ca6-9fbe-420b-8fa9-b13b9afd5878': 'POLYGON',
            '7c327f50-fd09-4456-b4b9-c2257952df3c': 'POLYGON',
            '9621782b-4996-436a-9a19-739e519b15d4': 'POLYGON',
            '5a0e6229-7dea-48ea-ac3b-fb3255b9f18a': 'POLYGON',
            'cacc1e2a-7fd9-49c2-b862-e566ace83e48': 'POLYGON',
            '661f412c-1e6f-4a94-806c-1da9537cd35a': 'POLYGON',
            '3b73f98b-2588-4391-9f07-2e45f6dfcbcb': 'POLYGON',
            'db4e7395-c8b9-4149-8741-4a25ea93bee3': 'POLYGON',
            '62ac0136-f7b3-4c29-bfad-80099a7186a3': 'POLYGON',
            'fa824bb5-2fd5-44af-b888-a8d0bb2bee00': 'POLYGON',
            'fa944757-74b8-4710-ba9b-a544959b33a6': 'POLYGON',
            'd510a96c-e9b0-4895-99da-64ebfa11ae44': 'POLYGON',
            '18a807ee-ed9b-4e56-80ec-5989358a7d87': 'POLYGON',
            '538961d2-b544-4878-9aa3-f1f10c5458ef': 'POLYGON',
            'f9c98a94-73b5-45b4-a4da-d767ca789e18': 'POLYGON',
            'fa730691-0fa2-4297-8b74-4a543ae6705a': 'POLYGON',
            '545a9577-dbb0-46ae-86cc-1d7a5a500161': 'POLYGON',
            '7459ae4b-8fd7-460f-8e39-a206828aa141': 'POLYGON',
            '623c684e-f9af-4222-a37d-df6bf330380e': 'POLYGON',
            'e1caac0d-04bc-43d9-89ae-333291d4531c': 'POINT',
            '3f1e1a65-d711-4e53-ab47-78b66ef20afa': 'POLYGON',
            '27971233-8a59-4207-8365-8200f71dbd5b': 'POLYGON',
            '06e3827a-16c3-461a-9bec-40b51159af16': 'POLYGON',
            'c073e401-9ccc-4639-b2ad-f457c3327ae3': 'POLYGON',
            '655e28ad-9e5f-414a-a40d-0a18e241ba6f': 'POINT',
            '1f07539a-46a5-405f-b30c-b109fa1f799f': 'POLYGON',
            '121ebb39-cb1e-49da-b826-77e599df430f': 'POLYGON',
            'fc7a1a78-216d-453d-bf33-90e7ef4eb291': 'POLYGON',
            'bd81f4c6-0112-4fe4-83b8-beec7b2085ac': 'POLYGON',
            '7b66f067-b724-423b-bd40-44d85538d514': 'POINT',
            'f691008f-2585-4659-872a-da5c6a444f66': 'POINT',
            '6e2e11ca-16d4-44d7-99d0-efa8921c8542': 'POINT',
            '38a6369a-981d-4391-8c2c-4573ec84fd37': 'POINT',
            'c9b2c8b6-de1a-49cf-8ec1-41b5ad633910': 'POINT',
            'd128c2dd-1c33-4d55-a99e-28b21edc4c10': 'POINT',
        };

        for (const id in finalObjects) {
            const object = await objectActions.getItem(id);

            let newObject = Object.assign({}, object, { visualType: finalObjects[id] });

            newObject.status = 'ACTIVE';
            newObject.type = newObject.type.value;
            newObject.typeArea = newObject.typeArea.value;
            newObject.weight = newObject.weight.value;
            newObject.categoryId = newObject.category ? newObject.category.id : null;
            newObject.typeOfOwnership = newObject.typeOfOwnership.value;

            if (newObject.link) {
                if (!Object.keys(newObject.link).length) {
                    newObject.link = { RUSSIAN: 'temp' };
                }
            } else {
                newObject.link = { RUSSIAN: 'temp' };
            }

            if (!newObject.categoryId) {
                continue;
            }

            await objectActions.updateItem(newObject);
        }
    };

    downloadObjectsToExcel = async () => {
        const _params = this.getParamsForList({
            showAll: true,
        });

        //const selected = this.state.selectedObjects;
        const allObjects = await objectActions.list(_params);
        // const allObjects = this.state.items;
        let objects = [];
        for (const object of allObjects.items) {
            if (!this.state.isNotSelectedObjects[object.id]) {
                objects.push(object);
            }
        }

        const objectDownloadUploadService = new ObjectsDownloadUploadService();
        this.promiseWithLoading(
            objectDownloadUploadService.getExcelFileFromObjects(
                objects,
                this.state.availableMunicipalAreas,
                this.state.availableIndustries.map((item) => ({ name: item.name, value: item.id })),
                this.state.availableTypeOfOwnership,
                this.state.availableLandCategories,
                this.state.availableLandTenures.map((item) => ({
                    name: item.name,
                    value: item.id,
                })),
                this.state.availableCategories.map((category) => ({
                    name: category.name.RUSSIAN,
                    value: category.id,
                })),
                this.state.types.map((type) => ({ name: type.RUSSIAN, value: type.value })),
                this.state.statuses,
                this.state.availableObjectStates.map((item) => ({
                    name: item.name,
                    value: item.id,
                })),
                this.props.language.languages,
            ),
        )
            .then((buffer) => {
                saveAs(
                    new Blob([buffer]),
                    `Объекты - ${new Date().toLocaleDateString('ru-Ru')}.xlsx`,
                );
            })
            // eslint-disable-next-line no-console
            .catch((error) => console.log(error));
    };

    UNSAFE_componentWillReceiveProps(_newProps, _nextContext) {
        void _newProps; // TODO костыли какие-то
        void _nextContext; // TODO костыли какие-то

        this.setState(
            {
                categories: this.props.categories.map((item) => {
                    item.isSelected = false;
                    return item;
                }),
            },
            () => {
                this.getFullNameCategories();
                this.setState({ categories: [] }, () => this.updateCategoriesForCreate());
            },
        );
    }

    setAllSelected() {
        // const _params = this.getParamsForList({
        //     showAll: true
        // });

        // this.promiseWithLoading(objectActions.list(_params)).then(res => {
        //     let selected = this.state.selectedObjects;
        //     for (const object of res.items) {
        //         selected[object.id] = object.id;
        //     }

        //     this.setState({ selectedObjects: selected });
        // });

        this.setState({ isNotSelectedObjects: {} });
    }

    getParamsForList(extraParams = {}) {
        let params = {
            searchString: this.state.searchString ? this.state.searchString : null,
            status: this.state.status ? this.state.status.value : null,
            type: this.state.type ? this.state.type.value : null,
            categories:
                this.state.filterCategories && this.state.filterCategories.length
                    ? this.state.filterCategories.map((item) => item.id)
                    : null,
            onlyMy: this.state.onlyMy
                ? this.state.onlyMy.value === AVAILABLE_STATUS_OBJECT.MY.value
                    ? true
                    : false
                : null,
            language: this.state.selectLanguage ? this.state.selectLanguage.value : 'RUSSIAN',
            municipalArea: this.municipalAreaValue,
            ...extraParams,
        };

        if (!this.state.type || !this.state.type.value) {
            return params;
        }

        if (this.state.type.value === 'INVESTMENT_OBJECT') {
            params.industry = this.state.industry ? this.state.industry.id : null;
        }
        if (this.state.type.value === 'PROPERTY') {
            params.landCategory = this.state.landCategory ? this.state.landCategory.value : null;
            params.typeArea = this.state.typeArea ? this.state.typeArea.id : null;
            params.typeOfOwnership = this.state.typeOfOwnership
                ? this.state.typeOfOwnership.value
                : null;
            params.distanceToNNMin = this.state.distanceToNN.values[0];
            params.distanceToNNMax = this.state.distanceToNN.values[1];
            params.minArea = this.state.area.values[0];
            params.maxArea = this.state.area.values[1];
            params.cadastralNumber = this.state.cadastralNumber ? this.state.cadastralNumber : null;
            params.industry = this.state.industry ? this.state.industry.id : null;
        }

        if (this.state.type.value === 'SEZ') {
            params.minArea = this.state.area.values[0];
            params.maxArea = this.state.area.values[1];
        }

        return params;
    }

    /**
     * Обновить список
     */
    updateContent(firstPage = false) {
        // if (!this.state.selectLanguage) {
        //     return;
        // }

        const listParams = this.getParamsForList({
            pageNo: firstPage ? 0 : this.state.pagination.pageNo,
            pageSize: this.state.pagination.pageSize,
        });

        this.promiseWithLoading(objectActions.list(listParams)).then((res) => {
            let pagination = this.state.pagination;
            if (firstPage) {
                pagination.pageNo = 0;
            }
            pagination.totalCount = res.totalCount;
            // let selected = this.state.selectedObjects;
            // for (const object of res.items) {
            //     selected[object.id] = object.id;
            // }

            // console.log(Object.keys(selected));

            this.setState(
                {
                    items: res.items,
                    pagination: pagination,
                    // selectedObjects: selected,
                },
                () => {
                    this.getFullNameCategories();
                    this.setAllSelected();
                },
            );
        });
    }

    /**
     * Очистить фильтр
     */
    clearFilter() {
        this.setState(
            {
                status: null,
                type: null,
                filterCategories: [],
                searchString: '',
                cadastralNumber: '',
                onlyMy: false,
                typeOfOwnership: null,
                landCategory: null,
                industry: null,
                typeArea: null,
                municipalArea: [],
                distanceToNN: {
                    ...this.state.distanceToNN,
                    values: [this.state.distanceToNNMin, this.state.distanceToNNMax],
                },
                area: {
                    ...this.state.area,
                    values: [this.state.areaMin, this.state.areaMax].map((item) => String(item)),
                    finalValues: [this.state.areaMin, this.state.areaMax].map((item) =>
                        String(item),
                    ),
                },
            },
            () => this.updateContent(true),
        );
    }

    /**
     * Просим удалить ректируемый элемент
     */
    openRemoveItem(itemId) {
        this.showConfirmModal(
            'Удаление объекта',
            'Вы действительно хотите удалить этот объект?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(objectActions.removeItem(itemId)).then(() =>
                    this.updateContent(true),
                );
            },
        );
    }

    // /**
    //  * Предложить активировать элемент
    //  * @param {*} itemId
    //  */
    // openActivateItem(itemId) {
    //     this.showConfirmModal('Активация объекта', 'Вы действительно хотите активировать этот объект?', 'Активировать', 'Отмена', this.actionActiveItem.bind(this, itemId));
    // }

    // /**
    //  * Действие активации элемента
    //  */
    // actionActiveItem(itemId) {
    //     this.promiseWithLoading(objectActions.activeItem(itemId))
    //         .then(() => this.updateContent(true))
    //         .then(() => WsReactBaseService.showToast(toast.success('Объект успешно активирован')));
    // }

    // /**
    //  * Предложить деактивировать элемент
    //  * @param {*} itemId
    //  */
    // openDeactivateItem(itemId) {
    //     this.showConfirmModal('Деактивация объекта', 'Вы действительно хотите деактивировать этот объект?', 'Деактивировать', 'Отмена', this.actionDeactiveItem.bind(this, itemId));
    // }

    // /**
    //  * Действие деактивации элемента
    //  */
    // actionDeactiveItem(itemId) {
    //     this.promiseWithLoading(objectActions.deactiveItem(itemId))
    //         .then(() => this.updateContent(true))
    //         .then(() => WsReactBaseService.showToast(toast.success('Объект успешно деактивирован')));
    // }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {objectListTemplate(this)}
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
        categories: state.categories.categories,
        language: state.language,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        categoriesActions: bindActionCreators(categoriesActions, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminObjectListPage);
