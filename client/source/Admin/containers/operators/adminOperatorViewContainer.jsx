import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import * as userActions from '../../actions/userActions';
import { operatorViewTemplate } from '../../templates/operators/view';
import * as categoriesActions from '../../../Map/actions/categoriesActions';

class AdminOperatorViewPage extends WsReactBaseContainer {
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

    setIsInvestAuthorized(isInvestAuthorized) {
        this.setState({ isInvestAuthorized });
    }

    /**
     * Обновить сущность
     */
    updateContent(forceUpdate = false) {
        if (
            !forceUpdate &&
            (!this.props.match ||
                !this.props.match.params ||
                !this.props.match.params.operatorId ||
                (this.state.item && this.props.match.params.operatorId === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(userActions.getItem(this.props.match.params.operatorId))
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
                {operatorViewTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminOperatorViewPage);
