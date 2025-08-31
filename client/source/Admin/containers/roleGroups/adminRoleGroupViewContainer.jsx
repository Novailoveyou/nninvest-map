import classnames from 'classnames';
//import { findIndex } from 'lodash';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import * as roleGroupActions from '../../actions/roleGroupActions';
import { roleGroupViewTemplate } from '../../templates/roleGroup/view';

class AdminRoleGroupViewPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            categories: [],
            selectLanguage: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState({ categories: newProps.categories }, () => this.updateContent());
        this.saveSelectLanguageAndUpdate(newProps);
    }

    UNSAFE_componentWillMount() {
        this.updateObjectCategories();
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
     * Получить полное имя категории
     */
    getCategoryFullName(category) {
        if (!category.parentId) {
            return LanguageService.getItemBySelectLanguage(
                category.fullName,
                this.props.language.languages,
            );
        }
        let find = this.recursiveFindCategoryById(category.parentId);
        return find
            ? `${LanguageService.getItemBySelectLanguage(
                  find.fullName,
                  this.props.language.languages,
              )} - ${LanguageService.getItemBySelectLanguage(
                  category.fullName,
                  this.props.language.languages,
              )}`
            : null;
    }

    /**
     * Пытаемся найти категорию
     */
    recursiveFindCategoryById(id, categories = this.props.categories) {
        let find = null;
        let index = categories.findIndex((el) => el.id === id); //findIndex(categories, el => el.id === id);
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
            .catch(() => this.goToState('/admin/roleGroups'));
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

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {roleGroupViewTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminRoleGroupViewPage);
