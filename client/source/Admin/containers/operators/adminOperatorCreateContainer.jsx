import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from "react-toastify";
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import * as roleGroupActions from '../../actions/roleGroupActions';
import * as userActions from '../../actions/userActions';
import { User } from '../../models/userModel';
import { operatorCreateTemplate } from '../../templates/operators/create';
import * as categoriesActions from '../../../Map/actions/categoriesActions';

class AdminOperatorCreatePage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new User({}),
            availableMunicipalAreas: [],
            isInvestAuthorized: { label: 'Оператор', value: '0' },
            availableSubTypes: [
                { label: 'Оператор', value: '0' },
                { label: 'Инвеступолномоченный', value: '1' },
            ],
        };
    }

    get itemIsValid() {
        const isFirstRequiredState = !!this.state.item.username && !!this.state.item.password;
        if (
            !this.state.isInvestAuthorized ||
            (this.state.isInvestAuthorized && this.state.isInvestAuthorized.value === '0')
        ) {
            return isFirstRequiredState;
        }

        return isFirstRequiredState && this.state.item.municipalArea !== null;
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

    toggleIsInvestAuthorized() {
        let item = this.state.item;
        item.isInvestAuthorized = !item.isInvestAuthorized;
        this.setState({ item });
    }

    setIsInvestAuthorized(isInvestAuthorized) {
        this.setState({ isInvestAuthorized });
    }

    /**
     * Действия создания элемента
     */
    async actionCreateItem() {
        let item = this.state.item;
        item.isInvestAuthorized =
            this.state.isInvestAuthorized && this.state.isInvestAuthorized.value === '1';
        let res = await this.promiseWithLoading(userActions.createItem(item.convertToCreateDTO()));
        this.goToState('/admin/operator/' + res.id + '/edit');
    }

    /**
     * Поиск ролевых групп
     * @param {*} searchString
     */
    async loadRoleGroup(searchString) {
        let _params = {
            pageNo: 0,
            pageSize: this.PAGE_SIZE_FOR_SEARCH,
            searchString: searchString,
        };
        let res = await this.promiseWithLoading(roleGroupActions.list(_params));
        return res.items;
    }

    async fetch() {
        const municipalAreas = await categoriesActions.getAvailableMunicipalAreas();

        this.setState({
            availableMunicipalAreas: municipalAreas.map((item) => ({
                value: item.id,
                label: item.title.RUSSIAN,
            })),
        });
    }

    componentDidMount() {
        super.componentDidMount();
        this.fetch();
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {operatorCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminOperatorCreatePage);
