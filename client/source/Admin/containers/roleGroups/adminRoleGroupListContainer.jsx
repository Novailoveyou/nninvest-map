import classnames from 'classnames';
//import { findIndex } from 'lodash';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { globalConfig } from '../../../config/globalConfig';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import * as roleGroupActions from '../../actions/roleGroupActions';
import { roleGroupListTemplate } from '../../templates/roleGroup/list';

class AdminRoleGroupListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            categories: [],
            selectLanguage: null,
        };
        this.createPagination(globalConfig.pageSize);
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true);
        this.saveSelectLanguageAndUpdate();
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState(
            {
                categories: newProps.categories.map((item) => {
                    item.isSelected = false;
                    return item;
                }),
            },
            () => this.getFullNameCategories(),
        );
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
    updateContent(firstPage = false) {
        let _params = {
            pageNo: firstPage ? 0 : this.state.pagination.pageNo,
            pageSize: this.state.pagination.pageSize,
        };
        this.promiseWithLoading(roleGroupActions.list(_params)).then((res) => {
            let pagination = this.state.pagination;
            if (firstPage) {
                pagination.pageNo = 0;
            }
            pagination.totalCount = res.totalCount;
            this.setState(
                {
                    items: res.items,
                    pagination: pagination,
                },
                () => this.getFullNameCategories(),
            );
        });
    }

    /**
     * Пытаемся найти категорию
     */
    recursiveFindCategoryById(id, categories = this.props.categories) {
        let find = null;
        let index = categories.findIndex((el) => el.id === id); // findIndex(categories, el => el.id === id);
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
     * Получить полные наименования категорий
     */
    getFullNameCategories() {
        this.setState({
            items: this.state.items.map((item) => {
                item.categories = item.categories.map((el) => {
                    let find = this.recursiveFindCategoryById(el.id);
                    if (find) {
                        el.fullName = find.fullName || find.name;
                    }
                    return el;
                });
                return item;
            }),
        });
    }

    /**
     * Просим удалить ректируемый элемент
     */
    openRemoveItem(itemId) {
        this.showConfirmModal(
            'Удаление ролевой группы',
            'Вы действительно хотите удалить эту ролевую группу?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(roleGroupActions.removeItem(itemId)).then(() =>
                    this.updateContent(true),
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
                {roleGroupListTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminRoleGroupListPage);
