import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from "react-toastify";
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
// WsReactBaseService
import { globalConfig } from '../../../config/globalConfig';
import * as municipalAreaActions from '../../actions/municipalAreaActions';
import { municipalAreasListTemplate } from '../../templates/municipalAreas/list';
import { LanguageService } from '../../../Global/services/languageService';

class AdminMunicipalAreasListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            selectLanguage: null,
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
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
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
     * Обновить список
     */
    async updateContent(firstPage = false) {
        let _params = {
            pageNo: firstPage ? 0 : this.state.pagination.pageNo,
            pageSize: this.state.pagination.pageSize,
        };
        let res = await this.promiseWithLoading(municipalAreaActions.list(_params));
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
            'Удаление муниципального образования',
            'Вы действительно хотите удалить это муниципальное образование?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(municipalAreaActions.removeItem(itemId)).then(() => {
                    // WsReactBaseService.showToast(toast.success('Муниципальное образование успешно удалено'));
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
                {municipalAreasListTemplate(this)}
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
export default connect(mapStateToProps, mapDispatchToProps)(AdminMunicipalAreasListPage);
