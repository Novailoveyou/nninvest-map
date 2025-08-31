import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from 'react-toastify';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { globalConfig } from '../../../config/globalConfig';
import { LanguageService } from '../../../Global/services/languageService';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import { stateCategoryGroupsListTemplate } from '../../templates/categoryGroups/list';

class AdminCategoryGroupsListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            showRemove: false,
            selectLanguage: null,
        };
        this.createPagination(globalConfig.pageSize);
    }

    componentDidMount() {
        super.componentDidMount();
        this.saveSelectLanguageAndUpdate();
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
        };
        let res = await this.promiseWithLoading(categoriesActions.getCategoryGroups(_params));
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
            'Удаление группы категорий',
            'Вы действительно хотите удалить эту группу категорий?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(categoriesActions.removeCategory(itemId)).then(() => {
                    // WsReactBaseService.showToast(toast.success('Группа категорий успешно удалена'));
                    this.updateContent(true);
                });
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
                {stateCategoryGroupsListTemplate(this)}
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
    };
}

function mapDispatchToProps() {
    return {};
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminCategoryGroupsListPage);
