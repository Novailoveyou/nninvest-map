import classnames from 'classnames';
//import { findIndex } from 'lodash';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import * as roleGroupActions from '../../actions/roleGroupActions';
import { roleGroupEditTemplate } from '../../templates/roleGroup/edit';

class AdminRoleGroupEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            categories: [],
            loaded: false,
            selectLanguage: null,
        };
    }

    get itemIsValid() {
        return (
            this.state.item.title && this.state.item.categories && this.state.item.categories.length
        );
    }

    componentDidMount() {
        super.componentDidMount();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillMount() {
        this.updateObjectCategories();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState({ categories: newProps.categories }, () => this.updateContent());
        this.saveSelectLanguageAndUpdate(newProps);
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
            () => this.updateContent(true),
        );
    }

    /**
     * Обновление категорий
     */
    updateObjectCategories() {
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false) {
        if (
            !forceUpdate &&
            (!this.props.match ||
                !this.props.match.params ||
                !this.props.match.params.roleGroupId ||
                (this.state.item && this.props.match.params.roleGroupId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(roleGroupActions.getItem(this.props.match.params.roleGroupId))
            .then((res) =>
                this.setState({
                    item: res,
                }),
            )
            .then(() =>
                this.setState({
                    loaded: true,
                    categories: this.state.categories.map((el) =>
                        this._checkSelectedCategory(this.state.item, el),
                    ),
                }),
            )
            .catch(() => this.goToState('/admin/roleGroups'));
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
     * Что делать при выборе категории
     * @param {*} category
     */
    changeCategoryHandler(categories) {
        let item = this.state.item;
        item.categories = categories;
        this.setState({ item: item });
    }

    /**
     * Действия сохранения элемента
     */
    async actionUpdateItem() {
        let res = await this.promiseWithLoading(
            roleGroupActions.updateItem(this.state.item.convertToDTO()),
        );
        WsReactBaseService.showToast(toast.success('Ролевая группа успешно сохранёна'));
        this.goToState('/admin/roleGroup/' + res.id + '/view');
    }

    /**
     * Просим удалить ректируемый элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление ролевой группы',
            'Вы действительно хотите удалить эту ролевую группу?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(roleGroupActions.removeItem(this.state.item.id)).then(() =>
                    this.goToState('/admin/roleGroups'),
                );
            },
        );
    }

    /**
     * Проверить выбранность категории
     * @param {*} category
     */
    _checkSelectedCategory(item, category) {
        category.isSelected = item.categories.findIndex((cat) => cat.id === category.id) > -1; //findIndex(item.categories, cat => cat.id === category.id) > -1;
        if (category.child.length) {
            category.child = category.child.map((child) =>
                this._checkSelectedCategory(item, child),
            );
        }
        if (category.child.filter((child) => child.isSelected).length) {
            category.isOpen = true;
        }
        if (
            category.child.filter((child) => child.isSelected).length === category.child.length &&
            category.isOpen
        ) {
            category.isSelected = true;
        }
        return category;
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {roleGroupEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminRoleGroupEditPage);
