import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { globalConfig } from '../../../config/globalConfig';
import { BASE_STATUS } from '../../../Global/enums/baseStatus';
import * as layersActions from '../../../Map/actions/layersActions';
import { layersListTemplate } from '../../templates/layers/list';

class AdminLayersListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            selectLanguage: null,
            searchString: '',
            status: null,
            statuses: Object.values(BASE_STATUS),
            nullLanguage: {
                name: 'Все языки',
                value: null,
            },
        };
        this.createPagination(globalConfig.pageSize);
    }

    componentDidMount() {
        super.componentDidMount();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps() {
        this.saveSelectLanguageAndUpdate();
    }

    /**
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        this.saveSelectLanguageAndUpdate(language);
    }

    /**
     * Сохранить выбраный язык в стейт и обновить данные
     */
    saveSelectLanguageAndUpdate(language = this.state.nullLanguage) {
        this.setState(
            {
                selectLanguage: language,
            },
            () => this.updateContent(true),
        );
    }

    /**
     * Очистить фильтр
     */
    clearFilter() {
        this.setState(
            {
                selectLanguage: this.state.nullLanguage,
                searchString: '',
                status: null,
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
            language: this.state.selectLanguage ? this.state.selectLanguage.value : null,
            searchString: this.state.searchString ? this.state.searchString : null,
            status: this.state.status ? this.state.status.value : null,
        };
        let res = await this.promiseWithLoading(layersActions.list(_params));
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
            'Удаление слоя',
            'Вы действительно хотите удалить этот слой?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(layersActions.removeItem(itemId)).then(() => {
                    WsReactBaseService.showToast(toast.success('Слой успешно удалён'));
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
                {layersListTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminLayersListPage);
