import classnames from 'classnames';
import * as React from 'react';
import { connect } from 'react-redux';
import { Redirect, Route, Switch } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { FlexBox } from 'ws-react-flex-layout';
import { WsReactTreeMenu } from 'ws-react-menu-tree';
import { AuthActions } from '../Auth/actions/authActions';
import { USER_ROLE } from '../Auth/enums/userRole';
import { AuthService } from '../Auth/services/authServices';
import * as languageActions from '../Global/actions/languageActions';
import { PreloaderService } from '../Global/services/preloaderService';
import AdminMainPage from './adminMainContainer';
import AdminCategoriesListPage from './containers/categories/adminCategoriesListContainer';
import AdminCategoryCreatePage from './containers/categories/adminCategoryCreateContainer';
import AdminCategoryEditPage from './containers/categories/adminCategoryEditContainer';
import AdminCategoryGroupEditPage from './containers/categoryGroups/adminCategoryGroupEditContainer';
import AdminCategoryGroupCreatePage from './containers/categoryGroups/adminCategoryGroupsCreateContainer';
import AdminCategoryGroupsListPage from './containers/categoryGroups/adminCategoryGroupsListContainer';
import AdminIndustiryCreateContainer from './containers/industry/AdminIndustiryCreateContainer';
import AdminIndustiryEditContainer from './containers/industry/AdminIndustiryEditContainer';
import AdminIndustiryListContainer from './containers/industry/AdminIndustiryListContainer';
import AdminIndustiryViewContainer from './containers/industry/AdminIndustiryViewContainer';
import adminLandCategoriesListContainer from './containers/landCategories/adminLandCategoriesListContainer';
import adminLandCategoryCreateContainer from './containers/landCategories/adminLandCategoryCreateContainer';
import adminLandCategoryEditContainer from './containers/landCategories/adminLandCategoryEditContainer';
import adminLandCategoryViewContainer from './containers/landCategories/adminLandCategoryViewContainer';
import adminLandTenureCreateContainer from './containers/landTenures/adminLandTenureCreateContainer';
import adminLandTenureEditContainer from './containers/landTenures/adminLandTenureEditContainer';
import adminLandTenureViewContainer from './containers/landTenures/adminLandTenureViewContainer';
import adminLandTenuresListContainer from './containers/landTenures/adminLandTenuresListContainer';
import AdminLayerCreatePage from './containers/layers/adminLayerCreateContainer';
import AdminLayerEditPage from './containers/layers/adminLayerEditContainer';
import AdminLayerViewPage from './containers/layers/adminLayerViewContainer';
import AdminLayersListPage from './containers/layers/adminLayersListContainer';
import AdminMunicipalAreaCreatePage from './containers/municiapAreas/AdminMunicipalAreaCreateContainer';
import AdminMunicipalAreaEditPage from './containers/municiapAreas/AdminMunicipalAreaEditContainer';
import AdminMunicipalAreaListPage from './containers/municiapAreas/AdminMunicipalAreaListContainer';
import AdminMunicipalAreaViewPage from './containers/municiapAreas/AdminMunicipalAreaViewContainer';
import AdminObjectCreatePage from './containers/objects/adminObjectCreateContainer';
import AdminObjectEditPage from './containers/objects/adminObjectEditContainer';
import AdminObjectListPage from './containers/objects/adminObjectListContainer';
import AdminObjectViewPage from './containers/objects/adminObjectViewContainer';
import AdminOperatorCreatePage from './containers/operators/adminOperatorCreateContainer';
import AdminOperatorEditPage from './containers/operators/adminOperatorEditContainer';
import AdminOperatorListPage from './containers/operators/adminOperatorListContainer';
import AdminOperatorViewPage from './containers/operators/adminOperatorViewContainer';
import AdminRoleGroupCreatePage from './containers/roleGroups/adminRoleGroupCreateContainer';
import AdminRoleGroupEditPage from './containers/roleGroups/adminRoleGroupEditContainer';
import AdminRoleGroupListPage from './containers/roleGroups/adminRoleGroupListContainer';
import AdminRoleGroupViewPage from './containers/roleGroups/adminRoleGroupViewContainer';
import AdminStateObjectCreatePage from './containers/stateObjects/adminStateObjectCreateContainer';
import AdminStateObjectEditPage from './containers/stateObjects/adminStateObjectEditContainer';
import AdminStateObjectListPage from './containers/stateObjects/adminStateObjectListContainer';
import AdminStateObjectViewPage from './containers/stateObjects/adminStateObjectViewContainer';
import adminTypeOfOwnershipCreateContainer from './containers/typeOfOwnerships/typeOfOwnershipCreateContainer';
import adminTypeOfOwnershipEditContainer from './containers/typeOfOwnerships/typeOfOwnershipEditContainer';
import adminTypeOfOwnershipListContainer from './containers/typeOfOwnerships/typeOfOwnershipListContainer';
import adminTypeOfOwnershipViewContainer from './containers/typeOfOwnerships/typeOfOwnershipViewContainer';
import AdminObjectLayerCreatePage from './containers/objectLayers/AdminObjectLayerCreateContainer';
import AdminObjectLayerEditPage from './containers/objectLayers/AdminObjectLayerEditContainer';
import AdminObjectLayerListPage from './containers/objectLayers/AdminObjectLayerListContainer';
import AdminObjectLayerViewPage from './containers/objectLayers/AdminObjectLayerViewContainer';

class AdminWrapper extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            menuItems: [],
        };
    }

    get userInfo() {
        return AuthService.getUserInfo();
    }

    componentDidMount() {
        super.componentDidMount();
        this.whoami();
        this.loadLanguages();
    }

    /**
     * Подгрузить языки
     */
    loadLanguages() {
        if (!!this.props.language.languages && !!this.props.language.languages.length) {
            return;
        }
        this.props.languageActions.list();
    }

    /**
     * Получить данные о пользователе
     */
    whoami() {
        this.promiseWithLoading(AuthActions.whoami()).then(() => {
            PreloaderService.hidePreloader();
            this.initMenu();
        });
    }

    /**
     * Выйти из системы
     */
    logout() {
        AuthService.logOut();
    }

    /**
     * Инициализируем меню
     */
    initMenu() {
        let items = [
            {
                state: '/admin/objects',
                childState: '/admin/object',
                title: 'Объекты',
            },
        ];
        if (this.userInfo && this.userInfo.role === USER_ROLE.ADMIN) {
            items = items.concat([
                {
                    state: '/admin/operators',
                    childState: '/admin/operator',
                    title: 'Операторы',
                },
                {
                    state: '/admin/roleGroups',
                    childState: '/admin/roleGroup',
                    title: 'Ролевые группы',
                },
                {
                    state: '/admin/layers',
                    childState: '/admin/layer',
                    title: 'Слои',
                },
                {
                    state: null,
                    childState: '/admin/dictionary',
                    title: 'Справочники',
                    child: [
                        {
                            state: '/admin/dictionary/state-objects',
                            childState: '/admin/dictionary/state-object',
                            title: 'Состояния объектов',
                        },
                        {
                            state: '/admin/dictionary/municipal-areas',
                            childState: '/admin/dictionary/municipal-areas',
                            title: 'Муниципальные образования',
                        },
                        {
                            state: '/admin/dictionary/industries',
                            childState: '/admin/dictionary/industries',
                            title: 'Отрасль',
                        },
                        {
                            state: '/admin/dictionary/land-categories',
                            childState: '/admin/dictionary/land-categories',
                            title: 'Категории земель',
                        },
                        {
                            state: '/admin/dictionary/land-tenures',
                            childState: '/admin/dictionary/land-tenures',
                            title: 'Виды права владения землей',
                        },
                        {
                            state: '/admin/dictionary/type-of-ownerships',
                            childState: '/admin/dictionary/type-of-ownerships',
                            title: 'Формы собственности',
                        },
                        {
                            state: '/admin/dictionary/object-layers',
                            childState: '/admin/dictionary/object-layers',
                            title: 'Слои объектов',
                        },
                    ],
                },
                {
                    state: null,
                    childState: '/admin/rubricator',
                    title: 'Рубрикатор объектов',
                    child: [
                        {
                            state: '/admin/rubricator/group-categorys',
                            childState: '/admin/rubricator/group-category',
                            title: 'Группы категорий',
                        },
                        {
                            state: '/admin/rubricator/categories',
                            childState: '/admin/rubricator/category',
                            title: 'Категории',
                        },
                    ],
                },
            ]);
        }
        this.setState({
            menuItems: items,
        });
    }

    /**
     * Я нахожусь в этом разделе
     * @param {*} famaly
     */
    isSelectFamaly(famaly) {
        if (!famaly) {
            return false;
        }
        let find = false;
        if (famaly instanceof Array) {
            famaly.forEach((item) => {
                if (this.props.location.pathname.indexOf(item) > -1) {
                    find = true;
                }
            });
        } else {
            find = this.props.location.pathname.indexOf(famaly) > -1;
        }
        return find;
    }

    /**
     * Что делать при нажатии на элемент меню
     * @param {*} item
     */
    handlerClickMenu(item) {
        if (!item || !item.state) {
            return;
        }
        this.goToState(item.state);
    }

    /**
     * Дополнительные условия для выделения пункта меню
     * @param {*} item
     */
    addConditionForSelect(item) {
        let find = false;
        if (!item) {
            return find;
        }
        if (!item.state) {
            if (item.child && item.child.length) {
                item.child.forEach((child) => {
                    if (this.addConditionForSelect(child)) {
                        find = true;
                    }
                });
            }
            return find;
        }
        if (item.state instanceof Array) {
            item.state.forEach((item) => {
                if (this.props.location && this.props.location.pathname.indexOf(item) > -1) {
                    find = true;
                }
            });
        } else {
            find = this.props.location && this.props.location.pathname.indexOf(item.state) > -1;
        }
        if (!find && item.child && item.child.length) {
            item.child.forEach((child) => {
                if (this.addConditionForSelect(child)) {
                    find = true;
                }
            });
        }
        if (
            !find &&
            item.childState &&
            item.childState.length &&
            this.addConditionForSelect({ state: item.childState })
        ) {
            find = true;
        }
        return find;
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} />;
        }
        return (
            !!this.userInfo && (
                <FlexBox row='start stretch' className={classnames('admin-wrap')}>
                    <div className={classnames('admin-wrap__left-panel')}>
                        <FlexBox row='start center' className={classnames('admin-wrap__user-info')}>
                            <FlexBox
                                flex={true}
                                className={classnames('text-overflow', 'admin-wrap__name-wrap')}
                            >
                                {this.userInfo.username}
                            </FlexBox>
                            <i
                                className={classnames('material-icons', 'pointer')}
                                onClick={() => this.logout()}
                            >
                                exit_to_app
                            </i>
                        </FlexBox>
                        <WsReactTreeMenu
                            prefixClass='custom-tree'
                            addConditionForSelect={(item) => this.addConditionForSelect(item)}
                            handlerClick={(item) => this.handlerClickMenu(item)}
                            items={this.state.menuItems}
                        />
                    </div>
                    <FlexBox flex={true} className={classnames('admin-wrap__content-panel')}>
                        {
                            <Switch>
                                <Redirect
                                    exact
                                    path={`${this.props.match.url}/`}
                                    to={`${this.props.match.url}/main`}
                                />
                                <Route
                                    path={`${this.props.match.url}/main`}
                                    component={AdminMainPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/operators`}
                                    component={AdminOperatorListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/operator/create`}
                                    component={AdminOperatorCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/operator/:operatorId/edit`}
                                    component={AdminOperatorEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/operator/:operatorId/view`}
                                    component={AdminOperatorViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/objects`}
                                    component={AdminObjectListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/object/create`}
                                    component={AdminObjectCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/object/:objectId/edit`}
                                    component={AdminObjectEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/object/:objectId/view`}
                                    component={AdminObjectViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/roleGroups`}
                                    component={AdminRoleGroupListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/roleGroup/create`}
                                    component={AdminRoleGroupCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/roleGroup/:roleGroupId/edit`}
                                    component={AdminRoleGroupEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/roleGroup/:roleGroupId/view`}
                                    component={AdminRoleGroupViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/state-objects`}
                                    component={AdminStateObjectListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/state-object/create`}
                                    component={AdminStateObjectCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/state-object/:stateObjectId/view`}
                                    component={AdminStateObjectViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/state-object/:stateObjectId/edit`}
                                    component={AdminStateObjectEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/municipal-areas/`}
                                    component={AdminMunicipalAreaListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/create`}
                                    component={AdminMunicipalAreaCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/view`}
                                    component={AdminMunicipalAreaViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/edit`}
                                    component={AdminMunicipalAreaEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/industries/`}
                                    component={AdminIndustiryListContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dict/create`}
                                    component={AdminIndustiryCreateContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dict/:id/view`}
                                    component={AdminIndustiryViewContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dict/:id/edit`}
                                    component={AdminIndustiryEditContainer}
                                />

                                <Route
                                    path={`${this.props.match.url}/dictionary/land-categories/`}
                                    component={adminLandCategoriesListContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/create-land-category`}
                                    component={adminLandCategoryCreateContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/view-land-category`}
                                    component={adminLandCategoryViewContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/edit-land-category`}
                                    component={adminLandCategoryEditContainer}
                                />

                                <Route
                                    path={`${this.props.match.url}/dictionary/land-tenures/`}
                                    component={adminLandTenuresListContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/create-land-tenure`}
                                    component={adminLandTenureCreateContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/view-land-tenure`}
                                    component={adminLandTenureViewContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/edit-land-tenure`}
                                    component={adminLandTenureEditContainer}
                                />

                                <Route
                                    path={`${this.props.match.url}/dictionary/type-of-ownerships/`}
                                    component={adminTypeOfOwnershipListContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/create-type-of-ownerships`}
                                    component={adminTypeOfOwnershipCreateContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/view-type-of-ownerships`}
                                    component={adminTypeOfOwnershipViewContainer}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/:id/edit-type-of-ownerships`}
                                    component={adminTypeOfOwnershipEditContainer}
                                />

                                <Route
                                    path={`${this.props.match.url}/dictionary/object-layers`}
                                    component={AdminObjectLayerListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/object-layer/create`}
                                    component={AdminObjectLayerCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/object-layer/:id/view`}
                                    component={AdminObjectLayerViewPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/dictionary/object-layer/:id/edit`}
                                    component={AdminObjectLayerEditPage}
                                />

                                <Route
                                    path={`${this.props.match.url}/rubricator/group-categorys`}
                                    component={AdminCategoryGroupsListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/rubricator/group-category/create`}
                                    component={AdminCategoryGroupCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/rubricator/group-category/:categoryGroupId/edit`}
                                    component={AdminCategoryGroupEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/rubricator/categories`}
                                    component={AdminCategoriesListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/rubricator/category/create`}
                                    component={AdminCategoryCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/rubricator/category/:categoryId/edit`}
                                    component={AdminCategoryEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/layers`}
                                    component={AdminLayersListPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/layer/create`}
                                    component={AdminLayerCreatePage}
                                />
                                <Route
                                    path={`${this.props.match.url}/layer/:layerId/edit`}
                                    component={AdminLayerEditPage}
                                />
                                <Route
                                    path={`${this.props.match.url}/layer/:layerId/view`}
                                    component={AdminLayerViewPage}
                                />
                            </Switch>
                        }
                        <ToastContainer toastClassName='global-toast' position='bottom-right' />
                    </FlexBox>
                </FlexBox>
            )
        );
    }
}

function mapStateToProps(state) {
    return {
        global: state.global,
        language: state.language,
    };
}

function mapDispatchToProps(dispatch) {
    return {
        languageActions: bindActionCreators(languageActions, dispatch),
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(AdminWrapper);
