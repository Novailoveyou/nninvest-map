import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { bindActionCreators } from 'redux';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import * as categoriesActions from '../../../Map/actions/categoriesActions';
import * as roleGroupActions from '../../actions/roleGroupActions';
import { RoleGroup } from '../../models/roleGroupModel';
import { roleGroupCreateTemplate } from '../../templates/roleGroup/create';

class AdminRoleGroupCreatePage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            createItem: new RoleGroup({}),
            categories: [],
        };
    }

    get itemIsValid() {
        return (
            this.state.createItem.title &&
            this.state.createItem.categories &&
            this.state.createItem.categories.length
        );
    }

    UNSAFE_componentWillMount() {
        this.updateObjectCategories();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setState({
            categories: newProps.categories.map((item) => {
                item.isSelected = false;
                return item;
            }),
        });
    }

    /**
     * Обновление категорий
     */
    updateObjectCategories() {
        if (this.props.categories.length) {
            this.setState({
                categories: this.props.categories.map((item) => {
                    item.isSelected = false;
                    return item;
                }),
            });
            return;
        }
        this.props.categoriesActions.getReduxCategoryGroups();
    }

    /**
     * Обновим какое-нибудь поле в создаваемом элементе
     * @param {*} value
     * @param {*} field
     */
    updateFieldEditItem(value, field, callback = null, timeout = this.DEFAULT_TIMEOUT_UPDATE) {
        let createItem = this.state.createItem;
        createItem[field] = value;
        this.updateState(createItem, 'createItem', callback, timeout);
    }

    /**
     * Что делать при выборе категории
     * @param {*} category
     */
    changeCategoryHandler(categories) {
        let item = this.state.createItem;
        item.categories = categories;
        this.setState({ createItem: item });
    }

    /**
     * Действия создания элемента
     */
    async actionCreateItem() {
        let res = await this.promiseWithLoading(
            roleGroupActions.createItem(this.state.createItem.convertToDTO()),
        );
        WsReactBaseService.showToast(toast.success('Ролевая группа успешно создана'));
        this.goToState('/admin/roleGroup/' + res.id + '/edit');
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {roleGroupCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminRoleGroupCreatePage);
