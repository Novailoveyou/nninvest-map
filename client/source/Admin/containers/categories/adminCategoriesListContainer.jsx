import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { globalConfig } from '../../../config/globalConfig';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { stateCategoriesListTemplate } from '../../templates/categories/list';

class AdminCategoriesListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            showRemove: false,
            selectLanguage: null,
            filterCategoryGroup: null,
        };
        this.createPagination(globalConfig.pageSize);
    }

    componentDidMount() {
        super.componentDidMount();
        this.saveSelectLanguageAndUpdate();
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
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
     * Обновить список
     */
    async updateContent(firstPage = false) {
        if (!this.state.selectLanguage) {
            return;
        }
        let _params = {
            pageNo: firstPage ? 0 : this.state.pagination.pageNo,
            pageSize: this.state.pagination.pageSize,
            language: this.state.selectLanguage.value,
            showRemove: this.state.showRemove ? true : null,
            categoryGroupId: this.state.filterCategoryGroup
                ? this.state.filterCategoryGroup.id
                : null,
        };
        let res = await this.promiseWithLoading(categoriesActions.getCategories(_params));
        let pagination = this.state.pagination;
        if (firstPage) {
            pagination.pageNo = 0;
        }
        pagination.totalCount = res.totalCount;
        this.setState({
            items: res.items,
            pagination: pagination,
        });
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem(itemId) {
        this.showConfirmModal(
            'Удаление категории',
            'Вы действительно хотите удалить эту категорию?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(categoriesActions.removeCategory(itemId)).then(() => {
                    // WsReactBaseService.showToast(toast.success('Категория успешно удалена'));
                    this.updateContent(true);
                });
            },
        );
    }

    /**
     * Получить наименование группы категорий
     */
    getGroupCategoryName(groupCategoryId) {
        let name = '';
        this.props.categories.forEach((item) => {
            if (item.id === groupCategoryId) {
                name = LanguageService.getItemBySelectLanguage(
                    item.name,
                    this.props.language.languages,
                );
            }
        });
        return name;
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
            return newItem;
        });
        if (searchString) {
            res = res.filter((item) => !!new RegExp(searchString, 'i').exec(item.fullName));
        }
        return res;
    }

    /**
     * Получить группу категорий с указанным ID
     */
    getCategoryGroup(id) {
        return this.props.categories.find((item) => item.id === id);
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {stateCategoriesListTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminCategoriesListPage);
