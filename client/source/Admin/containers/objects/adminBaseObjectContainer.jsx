import React from 'react';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { USER_ROLE } from '../../../Auth/enums/userRole';
import { AuthService } from '../../../Auth/services/authServices';
import { LanguageService } from '../../../Global/services/languageService';
import * as objectActions from '../../actions/objectActions';
// import * as stateObjectActions from "../../actions/stateObjectActions";
import { AttachmentService } from '../../services/attachmentService';
import { FIELDS_OBJECT, OBJECT_UPDATE_VALIDATION } from '../../services/objectUpdateValidation';
import { getGeoCoordsY, getGeoCoordsX } from '../../services/coordsServise';
import { VISUAL_TYPE_OBJECT } from '../../../Map/enums/visualTypeObject';
import Potrace from '../../services/potrace';
import svgPathParser from 'svg-path-parser';
import { toast } from 'react-toastify';

export default class AdminBaseObject extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.input = null;
    }

    coordsToString = (coords) =>
        coords[0] && Array.isArray(coords[0])
            ? JSON.stringify(coords[0].map((n) => [n.latitude, n.longitude])).slice(1, -1)
            : '';

    validateStringCoords = (coords = this.state.coordsString) => {
        if (!coords || !coords.trim()) {
            return {
                isValid: true,
                coords: [],
            };
        }
        try {
            const realCoords = JSON.parse(`[${coords}]`);
            if (!Array.isArray(realCoords) || realCoords.some((n) => !n[0] || !n[1])) {
                return {
                    isValid: false,
                    coords: null,
                };
            }
            return {
                isValid: true,
                coords: [realCoords.map((n) => ({ latitude: n[0], longitude: n[1] }))],
            };
        } catch (err) {
            return {
                isValid: false,
                coords: null,
            };
        }
    };

    get userInfo() {
        return AuthService.getUserInfo();
    }

    get isInvestAuthorized() {
        return this.userInfo ? this.userInfo.isInvestAuthorized : false;
    }

    get defaultLanguageValue() {
        if (!this.props.language.languages || !this.props.language.languages.length) {
            return '';
        }
        return this.props.language.languages.filter((el) => !!el.default)[0].value;
    }

    get defaultContact() {
        return 'АО «Корпорация развития Нижегородской области»';
    }

    get defaultPhone() {
        return '8 (831) 469-08-81';
    }

    get itemIsValid() {
        let requiredFields = OBJECT_UPDATE_VALIDATION[this.state.item.type.value].filter(
            (el) => el.required,
        );
        return (
            !!this.props.language.languages &&
            !!this.props.language.languages.length &&
            !!this.state.item.coords &&
            !!this.state.item.coords.length &&
            (!requiredFields.length ||
                !requiredFields.some((el) => {
                    let value = this.state.item[el.field];
                    if (el.language) {
                        return !value || !value[this.defaultLanguageValue];
                    }

                    return value === null || value === undefined || value === '';
                }))
        );
    }

    onClickNext() {
        this.setState({ currImg: this.state.currImg + 1 });
    }

    onClickPrev() {
        this.setState({ currImg: this.state.currImg - 1 });
    }

    onClose() {
        this.setState({ viewerIsOpen: !this.state.viewerIsOpen });
    }

    onViewImage(index) {
        this.setState({ currImg: index, viewerIsOpen: true });
    }

    getPhotoComment(photo) {
        if (!this.state.item.photoComments) {
            return '';
        }

        const comment = this.state.item.photoComments.find((item) => item.photo === photo);
        return comment ? comment.comment : '';
    }

    // onClick(e) {
    // console.log("AdminBaseObject -> onClick -> e", e);
    // }

    /**
     * Обновим какое-нибудь поле в редактируемом элементе
     * @param {*} value
     * @param {*} field
     */
    updateFieldEditItem(value, field) {
        let item = this.state.item;
        item[field] = value;
        this.setState({ item: item });
    }

    selectAvailableCategory() {
        const availableCategories = this.getCategoriesForCreateBySearchString();
        let item = this.state.item;
        if (
            item[FIELDS_OBJECT.CATEGORY] &&
            availableCategories.some((n) => n.id === item[FIELDS_OBJECT.CATEGORY].id)
        )
            return;
        item[FIELDS_OBJECT.CATEGORY] = availableCategories.length ? availableCategories[0] : null;
        this.setState({ item: item });
    }

    toggleIsShowSupply(supplyName) {
        let supply = this.state[supplyName];
        supply = !supply;
        this.setState({ [supplyName]: supply });
    }

    updatePhotoComments(value, index) {
        let item = this.state.item;
        let photoComments = item.photoComments;
        photoComments[index].comment = value;
        item.photoComments = photoComments;

        this.setState({ item: item });
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldEditLanguageItem(value, langValue, field) {
        let item = this.state.item;
        if (!item[field]) {
            item[field] = this.copyObject(LanguageService.LANGUAGES_ITEMS.DEFAULT);
        }
        item[field][langValue] = value;
        this.setState({ item: item });
    }

    /**
     * Обновление категорий
     */
    updateObjectCategories() {
        if (this.props.categories.length) {
            this.setState({
                categories: this.props.categories.map((item) => {
                    item.isSelected = false;
                    return item;
                }),
            });
            return;
        }
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    /**
     * Составить массив категорий которые можно использовать для создания объектов
     */
    updateCategoriesForCreate(categories = this.props.categories) {
        categories.forEach((item) => {
            if (!item.child || !item.child.length) {
                let categories = this.state.categories;
                categories.push(item);
                this.setState({ categories: categories });
            } else {
                this.updateCategoriesForCreate(item.child);
            }
        });
    }

    /**
     * Получить категории для создания в зависимости от строки поиска
     * @param {*} searchString
     */
    getCategoriesForCreateBySearchString(searchString) {
        const visibleCategories = this.props.categories.filter(
            (item) =>
                !this.state.item?.type?.value ||
                item.category?.value === this.state.item?.type?.value,
        );
        let res = this.getChildCategoriesWithFullName(visibleCategories);
        if (searchString) {
            res = res.filter((item) => !!new RegExp(searchString, 'i').exec(item.fullName));
        }
        return res;
    }

    /**
     * Получить массив дочерних категорий с нормальным fullName
     * @param {*} categories
     */
    getChildCategoriesWithFullName(categories = this.props.categories) {
        let array = [];
        categories.forEach((item) => {
            if (item.child.length) {
                array = array.concat(this.getChildCategoriesWithFullName(item.child));
            } else {
                if (
                    AuthService.getUserInfo().role === USER_ROLE.OPERATOR &&
                    (!AuthService.getUserInfo().roleGroup ||
                        !AuthService.getUserInfo().roleGroup.length ||
                        !this.findCategoryIdInRoleGroups(item.id))
                ) {
                    return;
                }
                let newItem = { ...item };
                newItem.fullName = LanguageService.getItemBySelectLanguage(
                    item.fullName,
                    this.props.language.languages,
                );
                array.push(newItem);
            }
        });
        return array;
    }

    getItemsByLang(items = [], field = '') {
        if (!items) {
            return [];
        }

        if (!field) {
            return items;
        }

        return items.map((item) =>
            Object.assign({}, item, {
                [field]: LanguageService.getItemBySelectLanguage(
                    item[field],
                    this.props.language.languages,
                ),
            }),
        );
    }

    /**
     * Найти категорию в своих ролевых группах
     * @param {*} categoryId
     */
    findCategoryIdInRoleGroups(categoryId) {
        let find = false;
        AuthService.getUserInfo().roleGroup.forEach((item) => {
            item.categories.forEach((cat) => {
                if (cat.id === categoryId) {
                    find = true;
                }
            });
        });
        return find;
    }

    /**
     * Получить полные наименования категорий
     */
    getFullNameCategories() {
        this.setState({
            items: this.state.items.map((item) => {
                if (!item.category) {
                    item.category = {
                        fullName: '',
                    };
                    return item;
                }

                let find = this.recursiveFindCategoryById(item.category.id);
                if (find) {
                    item.category.fullName = find.fullName || find.name;
                }
                return item;
            }),
        });
    }

    /**
     * Обновим координаты
     * @param {*} coords
     */
    updateCoords(coords) {
        let item = this.state.item;
        item.coords = coords;
        this.setState({ item: item, coordsString: this.coordsToString(item.coords) });
    }

    /**
     * Изменить цвет объекта
     * @param {*} color
     */
    handleChangeColor(color) {
        if (!color) {
            return;
        }
        let item = this.state.item;
        item.color = color.hex;
        this.setState({ item: item });
    }

    handleChangeSumInvestments(sumInvestments) {
        if (!sumInvestments) {
            return;
        }
        let item = this.state.item;
        item.sumInvestments = sumInvestments;
        this.setState({ item: item });
    }

    handleChangeIndustry(industry) {
        if (!industry) {
            return;
        }
        let item = this.state.item;
        item.industry = industry;
        this.setState({ item: item });
    }

    handleChangeMunicipalArea(municipalArea) {
        if (!municipalArea) {
            return;
        }
        let item = this.state.item;
        item.municipalArea = municipalArea;
        this.setState({ item: item });
    }

    handleChangeNumberProp(value, propName) {
        let item = this.state.item;
        item[propName] = Number(value);
        this.setState({ item: item });
    }

    /**
     * Изменить тип объекта
     * @param {*} weight
     */
    handleChangeVisualType(visualType, force = false) {
        let item = this.state.item;
        if (
            !force &&
            !!item.coords &&
            !!item.coords.length &&
            !!item.coords[0] &&
            !!item.coords[0].length
        ) {
            this.showConfirmModal(
                'Внимание',
                'При смене типа отображения ранее нарисованые объекты будут удалены?',
                'Поменять тип',
                'Отмена',
                async () => {
                    item.coords = [];
                    item.visualType = visualType;
                    this.setState({ item: item, coordsString: this.coordsToString(item.coords) });
                },
            );
            return;
        }
        item.coords = [];
        item.visualType = visualType;
        this.setState({ item: item, coordsString: this.coordsToString(item.coords) });
    }

    handleReDrawPointsByTextField(force = !this.state.item.coords[0]) {
        const isEqualCoords =
            this.coordsToString(this.state.item.coords) === this.state.coordsString;
        const validationResult = this.validateStringCoords();
        if (isEqualCoords || !validationResult.isValid) return;

        if (!force) {
            this.showConfirmModal(
                'Внимание',
                'Ранее нарисованые объекты будут удалены?',
                'Продолжить',
                'Отмена',
                () => {
                    this.handleChangeVisualType(this.state.item.visualType, true);
                    setTimeout(
                        () =>
                            this.updateCoords(
                                validationResult.coords.length ? validationResult.coords : [],
                            ),
                        200,
                    );
                },
            );
            return;
        }
        this.handleChangeVisualType(this.state.item.visualType, true);
        setTimeout(
            () => this.updateCoords(validationResult.coords.length ? validationResult.coords : []),
            200,
        );
    }

    handleAutoDrawPoints(force = false) {
        let coords = [...this.state.rreestr.coords];
        if (!force) {
            this.showConfirmModal(
                'Внимание',
                'Ранее нарисованые объекты будут удалены?',
                'Продолжить',
                'Отмена',
                () => {
                    this.handleChangeVisualType(VISUAL_TYPE_OBJECT.POLYGON, true);
                    this.setState({ isEditByAutoDraw: true });
                    setTimeout(() => this.updateCoords(coords.length ? [coords] : []), 200);
                },
            );
            return;
        }
        this.handleChangeVisualType(VISUAL_TYPE_OBJECT.POLYGON, true);
        this.setState({ isEditByAutoDraw: true });
        setTimeout(() => this.updateCoords(coords.length ? [coords] : []), 200);
    }

    convertImageToSvg(data, size = 1) {
        return new Promise((resolve) => {
            const url = URL.createObjectURL(data);
            Potrace.loadImageFromUrl(url);
            Potrace.process(() => {
                URL.revokeObjectURL(url);
                resolve(Potrace.getSVG(size, 'curve'));
            });
        });
    }

    extractSvgPoints(svg) {
        const dMatch = svg.match(/<path d=".*?"/gm);
        if (!dMatch || !dMatch.length) return null;
        const d = dMatch[0].split('"');
        if (!d[1]) return null;
        const points = svgPathParser.parseSVG(d[1]);
        return svgPathParser.makeAbsolute(points);
    }

    changeStateFromRkk = (feature = this.state.rreestr, type = 'all') => {
        // Зависимость от стейта кадастрового номера
        if (!feature) return;
        const { address, cad_cost, area_value, category_type, coords } = feature;
        if (
            !this.state.item.address[this.state.selectLanguage.value] &&
            ['all', 'address'].includes(type)
        ) {
            this.updateFieldEditLanguageItem(
                address,
                this.state.selectLanguage.value,
                FIELDS_OBJECT.ADDRESS,
            );
        }
        if (!this.state.item.cadastralCost && ['all', 'cadastralCost'].includes(type)) {
            this.updateFieldEditItem(cad_cost, 'cadastralCost');
        }
        if (!this.state.item.area && ['all', 'area'].includes(type)) {
            this.updateFieldEditItem(area_value, 'area');
        }
        if (!this.state.item.landCategory && ['all', 'landCategory'].includes(type)) {
            const landCat = this.getItemsByLang(this.state.availableLandCategories, 'label').find(
                (item) => item.value === category_type,
            );
            if (landCat) {
                this.updateFieldEditItem(landCat, FIELDS_OBJECT.LAND_CATEGORY);
            }
        }
        if (
            (!this.state.item.coords || !this.state.item.coords.length) &&
            ['all', 'coords'].includes(type)
        ) {
            if (coords && coords.length) {
                this.setState({ isEditByAutoDraw: true });
                this.handleChangeVisualType(VISUAL_TYPE_OBJECT.POLYGON);
                this.updateCoords(coords.length ? [coords] : []);
            }
        }
    };

    asyncHandleCadastrBlur = async (value) => {
        if (this.state.rreestr && value === this.state.rreestr.cn) return;
        this.setState({ rreestr: null, isEditByAutoDraw: false });
        if (!value || !/^\d+:\d+:\d+:\d+$/.test(value)) return;
        const fetchAndHandleCadastrInfo = async () => {
            const feature = await objectActions.rkkInfo(value);
            if (feature && feature.extent && feature.id) {
                try {
                    const imagePadding = 10;
                    // Получаем изображение объекта
                    const blob = await objectActions.getObjectTileImage(
                        feature.extent,
                        feature.id,
                        imagePadding,
                        feature.type,
                    );
                    if (!blob)
                        throw new Error(
                            'Не удалось загрузить изображение объекта. Перейдите по ссылке (https://pkk.rosreestr.ru) и попробуйте запросить данные снова',
                        );
                    // Переводим его в свг
                    const svg = await this.convertImageToSvg(blob);
                    if (!svg) throw new Error('Не удалось получить координаты объекта');
                    // Вытаскиваем точки
                    const points = this.extractSvgPoints(svg);
                    if (!points || !points.length)
                        throw new Error('Не удалось получить координаты границ объекта');
                    // Убираем линии, относящиеся к контуру изображения
                    let filteredPoints = points.slice(9);
                    if (!filteredPoints.length) throw new Error('Объект отсутствует');
                    // Пытаемся убрать переходы, чтобы в полигоне не было дырок
                    const moveIndex = filteredPoints.slice(1).findIndex((n) => n.code === 'M');
                    const calculatedCoords = filteredPoints
                        .slice(0, moveIndex || undefined)
                        .map((n) => ({
                            latitude: getGeoCoordsY(feature.extent.ymax - n.y + imagePadding),
                            longitude: getGeoCoordsX(feature.extent.xmin + n.x - imagePadding),
                        }));
                    feature.coords = calculatedCoords;
                } catch (err) {
                    toast.error('Не удалось получить координаты границ объекта');
                }
            } else if (feature && !feature.extent) {
                toast.error('У объекта отсутствуют координаты границ');
            }
            this.setState({ rreestr: feature });
            this.changeStateFromRkk(feature);
        };
        fetchAndHandleCadastrInfo();
    };

    /**
     * Изменить толщину объекта
     * @param {*} weight
     */
    handleChangeWeight(weight) {
        let item = this.state.item;
        item.weight = weight;
        this.setState({ item: item });
    }

    /**
     * Пытаемся найти категорию
     */
    recursiveFindCategoryById(id, categories = this.props.categories) {
        let find = null;
        let index = categories.findIndex((el) => el.id === id);
        if (index > -1) {
            return categories[index];
        }
        categories.forEach((item) => {
            if (item.child.length) {
                let findChild = this.recursiveFindCategoryById(id, item.child);
                if (findChild) {
                    find = findChild;
                }
            }
        });
        return find;
    }

    /**
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
    }

    /**
     * Сохранить выбраный язык в стейт и обновить данные
     */
    saveSelectLanguageAndUpdate(props = this.props) {
        this.setState(
            {
                selectLanguage: LanguageService.getSelectLanguage()
                    ? LanguageService.getSelectLanguage()
                    : props.language.languages.filter((el) => !!el.default)[0],
            },
            () => {
                this.updateContent(true);
                // if (this.setAllSelected) {
                //     this.setAllSelected();
                // }
            },
        );
    }

    /**
     * Загрузить фотографию
     */
    uploadImage(event) {
        this.hideError();
        let file = event.target.files[0];
        if (this.input.files && this.input.files[0]) {
            let reader = new FileReader();
            reader.onload = (e) => {
                let fileInfo = AttachmentService.getFileField(e);
                fileInfo.name = this.input.files[0].name;
                fileInfo.multiPartFile = file;
                const isValid = this.checkLoadedFile(fileInfo);
                if (!isValid) {
                    return;
                }

                let loadedFiles = this.state.loadedFiles;
                loadedFiles.push(fileInfo);
                this.setState({ loadedFiles });
                this.uploadSelectFile(fileInfo);
            };
            reader.readAsDataURL(this.input.files[0]);
        }
    }

    /**
     * Проверить загружаемый файл
     */
    checkLoadedFile(loadedFile) {
        const MAX_SIZE_MEGABAIT = 10;
        const MAX_FILES_COUNT = 11;

        if (this.state.loadedFiles.length > MAX_FILES_COUNT) {
            this.showError('Максимум 11 файлов');
            return false;
        }

        if (loadedFile.size > AttachmentService.BYTE_OF_MEGABAIT * MAX_SIZE_MEGABAIT) {
            this.showError('Размер файла превышает 10 Мб');
            // return this.setState({ loadedFile: null });
            return false;
        }
        if (!loadedFile.icon) {
            this.showError('Можно загрузить файл только с расширением jpg, png, gif');
            // return this.setState({ loadedFile: null });
            return false;
        }
        this.uploadSelectFile();
        return true;
    }

    /**
     * Загрузить на бэк выбраный файл
     */
    uploadSelectFile(file) {
        this.promiseWithLoading(objectActions.uploadPhoto(file.multiPartFile)).then((res) => {
            let photos = Array.from(this.state.item.photos);
            let photoComments = Array.from(this.state.item.photoComments);
            photos.push(res);
            photoComments.push({ photo: res, comment: '' });
            let item = this.state.item;
            item.photos = photos;
            item.photoComments = photoComments;
            this.setState({ item: item });
        });
    }

    removePhoto(index) {
        let photos = Array.from(this.state.item.photos);
        photos.splice(index, 1);
        let item = this.state.item;
        item.photos = photos;
        this.setState({ item: item });
    }

    /**
     * Показать ошибку
     */
    showError(errorText) {
        this.setState({
            errorText: errorText,
        });
    }

    /**
     * Скрыть ошибку
     */
    hideError() {
        this.setState({
            errorText: null,
        });
    }

    /**
     * Подтянем нормальную категорию в объект
     */
    updateCategoryFromObject() {
        let array = this.getCategoriesForCreateBySearchString();
        let item = this.state.item;
        let index = item.category ? array.findIndex((el) => el.id === item.category.id) : -1;
        if (index === -1) {
            return;
        }
        item.category = array[index];
        this.setState({
            item: item,
        });
        // autosize(document.querySelectorAll('textarea'));
    }

    removeRow = (index, property = 'taxes') => {
        const item = this.state.item;
        item[property].splice(index, 1);
        this.setState({ item });
    };

    setTableField = (type, index, value, language, property = 'taxes') => {
        // autosize(document.querySelectorAll('textarea'));
        const item = this.state.item;
        if (item[property][index]) {
            item[property][index][type][language] = value;
        } else {
            const newItem = {
                name: {},
                value: {},
            };
            this.props.language.languages.forEach((lang) => {
                newItem.name[lang.value] = '';
                newItem.value[lang.value] = '';
            });
            newItem[type][language] = value;
            item[property].push(newItem);
        }
        this.setState({ item });
        if (
            index === item[property].length - 1 &&
            item[property][index].name &&
            item[property][index].value &&
            !Object.values(item[property][item[property].length - 1].name).some((n) => n) &&
            !Object.values(item[property][item[property].length - 1].value).some((n) => n)
        ) {
            this.removeRow(item[property].length - 1);
        }
    };

    render() {
        return <div></div>;
    }
}
