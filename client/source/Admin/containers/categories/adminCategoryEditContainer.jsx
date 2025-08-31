import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { TYPE_CATEGORY } from '../../../Map/enums/typeCategory';
import { categoryEditTemplate } from '../../templates/categories/edit';

class AdminCategoryEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            categoryGroups: [],
            selectLanguage: null,
        };
    }

    get itemIsValid() {
        return (
            !!this.props.language.languages &&
            !!this.props.language.languages.length &&
            !!this.state.item.name &&
            !!this.defaultLanguage &&
            !!this.state.item.type &&
            !!this.state.item.parentCategory
        );
    }

    get defaultLanguage() {
        return this.state.item.name[
            this.props.language.languages.filter((el) => !!el.default)[0].value
        ];
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true);
        this.createAllLanguageFieldInTitle();
        this.props.categoriesActions.getReduxCategoryGroups();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(true, newProps);
        this.createAllLanguageFieldInTitle(newProps);
    }

    /**
     * Сохранить выбраный язык в стейт и обновить данные
     */
    saveSelectLanguageAndUpdate() {
        this.setState(
            {
                selectLanguage: LanguageService.getSelectLanguage()
                    ? LanguageService.getSelectLanguage()
                    : this.props.language.languages.filter((el) => !!el.default)[0],
            },
            () => this.updateContent(true),
        );
    }

    /**
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.categoryId ||
                (this.state.item && props.match.params.categoryId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(categoriesActions.getCategory(props.match.params.categoryId))
            .then((res) =>
                this.setState({
                    item: res,
                }),
            )
            .then(() =>
                this.state.item.parentId
                    ? categoriesActions.getCategory(this.state.item.parentId)
                    : Promise.resolve(),
            )
            .then((res) => {
                if (res) {
                    let category = this.state.item;
                    let parentCategory = res;
                    parentCategory.fullName = LanguageService.getItemBySelectLanguage(
                        res.fullName,
                        props.language.languages,
                    );
                    parentCategory.name = LanguageService.getItemBySelectLanguage(
                        res.name,
                        props.language.languages,
                    );
                    this.setState({
                        item: Object.assign(category, { parentCategory: parentCategory }),
                    });
                }
            })
            .catch(() => this.goToState('/admin/rubricator/categories'));
    }

    /**
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageFieldInTitle(props = this.props) {
        if (!item || !props.language.languages || !props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        props.language.languages.forEach((lang) => {
            item.name[lang.value] = item.name[lang.value] ? item.name[lang.value] : '';
        });
        this.setState({
            item: item,
        });
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldTitle(value, langValue) {
        let item = this.state.item;
        item.name[langValue] = value;
        this.setState({ item: item });
    }

    /**
     * Действия создания элемента
     */
    async actionUpdateItem() {
        if (this.state.item.parentCategory) {
            this.state.item.parentId = this.state.item.parentCategory.id;
        }
        await this.promiseWithLoading(
            categoriesActions.updateCategory(Object.assign(this.state.item.convertToDTO())),
        );
        // WsReactBaseService.showToast(toast.success('Категория успешно обновлена'));
        this.goToState('/admin/rubricator/categories');
    }

    /**
     * Получить категории для создания в зависимости от строки поиска
     * @param {*} searchString
     */
    getCategoriesForCreateBySearchString(searchString) {
        let res = this.props.categories.map((item) => {
            let newItem = { ...item };
            newItem.fullName = LanguageService.getItemBySelectLanguage(
                item.fullName,
                this.props.language.languages,
            );
            newItem.name = LanguageService.getItemBySelectLanguage(
                item.name,
                this.props.language.languages,
            );
            return newItem;
        });
        if (searchString) {
            res = res.filter((item) => !!new RegExp(searchString, 'i').exec(item.fullName));
        }
        return res;
    }

    /**
     * Получить типы категорий
     * @param {*} searchString
     */
    getCategoryTypesBySearchString(searchString) {
        return Object.values(TYPE_CATEGORY).filter(
            (item) => !!new RegExp(searchString, 'i').exec(item.name),
        );
    }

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

    /**
     * Удаление категории
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление категории',
            'Вы действительно хотите удалить эту категорию?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(categoriesActions.removeCategory(this.state.item.id)).then(
                    () => {
                        // WsReactBaseService.showToast(toast.success('Категория успешно удалена'));
                        this.goToState('/admin/rubricator/categories');
                    },
                );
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
                {categoryEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminCategoryEditPage);
