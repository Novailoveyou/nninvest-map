import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import * as roleGroupActions from '../../actions/roleGroupActions';
import * as userActions from '../../actions/userActions';
import { operatorEditTemplate } from '../../templates/operators/edit';
import * as categoriesActions from '../../../Map/actions/categoriesActions';

class AdminOperatorEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: null,
            showEditPassword: false,
            availableMunicipalAreas: [],
            isInvestAuthorized: { label: 'Оператор', value: '0' },
            availableSubTypes: [
                { label: 'Оператор', value: '0' },
                { label: 'Инвеступолномоченный', value: '1' },
            ],
        };
    }

    get itemIsValid() {
        const isFirstRequiredState = !!this.state.item.username;
        if (
            !this.state.isInvestAuthorized ||
            (this.state.isInvestAuthorized && this.state.isInvestAuthorized.value === '0')
        ) {
            return isFirstRequiredState;
        }
        return isFirstRequiredState && this.state.item.municipalArea !== null;
    }

    async fetch(callback) {
        const municipalAreas = await categoriesActions.getAvailableMunicipalAreas();

        this.setState(
            {
                availableMunicipalAreas: municipalAreas.map((item) => ({
                    value: item.id,
                    label: item.title.RUSSIAN,
                })),
            },
            () => callback(),
        );
    }

    componentDidMount() {
        super.componentDidMount();
        this.fetch(() => this.updateContent());
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(false, newProps);
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.operatorId ||
                (this.state.item && props.match.params.operatorId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(userActions.getItem(props.match.params.operatorId))
            .then((res) => {
                let isInvestAuthorized = res.isInvestAuthorized
                    ? this.state.availableSubTypes[1]
                    : this.state.availableSubTypes[0];
                const municipalAreaIndex = this.state.availableMunicipalAreas.findIndex(
                    (item) => item.value === res.municipalArea,
                );
                res.municipalArea =
                    municipalAreaIndex !== -1
                        ? this.state.availableMunicipalAreas[municipalAreaIndex]
                        : null;

                this.setState({
                    item: res,
                    isInvestAuthorized,
                });
            })
            .catch(() => this.goToState('/admin/operators'));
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

    setIsInvestAuthorized(isInvestAuthorized) {
        this.setState({ isInvestAuthorized });
    }

    toggleIsInvestAuthorized() {
        let item = this.state.item;
        item.isInvestAuthorized = !item.isInvestAuthorized;
        this.setState({ item });
    }

    /**
     * Действия сохранения элемента
     */
    async actionUpdateItem() {
        let item = this.state.item;
        item.isInvestAuthorized =
            this.state.isInvestAuthorized && this.state.isInvestAuthorized.value === '1';
        let res = await this.promiseWithLoading(userActions.updateItem(item.convertToUpdateDTO()));
        WsReactBaseService.showToast(toast.success('Оператор успешно сохранён'));
        this.goToState('/admin/operator/' + res.id + '/view');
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

    /**
     * Просим удалить ректируемый элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление оператора',
            'Вы действительно хотите удалить этого оператора?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(userActions.removeItem(this.state.item.id)).then(() => {
                    WsReactBaseService.showToast(toast.success('Пользователь успешно удалён'));
                    this.goToState('/admin/operators');
                });
            },
        );
    }

    /**
     * Просим активировать элемент
     */
    openActivateItem() {
        this.showConfirmModal(
            'Активация пользователя',
            'Вы действительно хотите активировать этого пользователя?',
            'Активировать',
            'Отмена',
            () => {
                this.promiseWithLoading(userActions.activateItem(this.state.item.id)).then(() => {
                    WsReactBaseService.showToast(toast.success('Пароль успешно активирован'));
                    this.updateContent(true);
                });
            },
        );
    }

    /**
     * Просим деактивировать элемент
     */
    openDeActivateItem() {
        this.showConfirmModal(
            'Деактивация пользователя',
            'Вы действительно хотите деактивировать этого пользователя?',
            'Деактивировать',
            'Отмена',
            () => {
                this.promiseWithLoading(userActions.deactivateItem(this.state.item.id)).then(() => {
                    WsReactBaseService.showToast(toast.success('Пароль успешно деактивирован'));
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
                {operatorEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminOperatorEditPage);
