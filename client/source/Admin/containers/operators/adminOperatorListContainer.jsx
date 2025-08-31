import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { globalConfig } from '../../../config/globalConfig';
import * as roleGroupActions from '../../actions/roleGroupActions';
import * as userActions from '../../actions/userActions';
import { SORT_USERS } from '../../enums/sortUsers';
import { operatorListTemplate } from '../../templates/operators/list';

class AdminOperatorListPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            items: [],
            searchString: '',
            showRemove: false,
            sortDirection: SORT_USERS.CREATE_DATE,
        };
        this.createPagination(globalConfig.pageSize);
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true);
    }

    get itemIsValid() {
        return this.state.editItem.id
            ? true
            : this.state.editItem.username && this.state.editItem.password;
    }

    /**
     * Очистить фильтр
     */
    clearFilter() {
        this.setState(
            {
                searchString: '',
                showRemove: false,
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
            searchString: this.state.searchString ? this.state.searchString : null,
            showRemove: this.state.showRemove ? true : null,
            sortDirection: this.state.sortDirection.value,
        };
        let res = await this.promiseWithLoading(userActions.list(_params));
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
     * Поиск ролевых групп
     * @param {*} searchString
     */
    loadRoleGroup(searchString) {
        let _params = {
            pageNo: 0,
            pageSize: this.PAGE_SIZE_FOR_SEARCH,
            searchString: searchString,
        };
        return this.promiseWithLoading(roleGroupActions.list(_params)).then((res) => res.items);
    }

    /**
     * Просим удалить ректируемый элемент
     */
    openRemoveItem(itemId) {
        this.showConfirmModal(
            'Удаление оператора',
            'Вы действительно хотите удалить этого оператора?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(userActions.removeItem(itemId)).then(() =>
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
                {operatorListTemplate(this)}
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
    };
}

function mapDispatchToProps() {
    return {};
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminOperatorListPage);
