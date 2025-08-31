import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as objectLayerActions from '../../actions/objectLayerActions';
import { objectLayersViewTemplate } from '../../templates/objectLayers/view';
import { ObjectLayer } from 'source/Admin/models/objectLayer';

class AdminObjectLayersViewPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new ObjectLayer({ title: '' }),
            selectLanguage: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(false, newProps);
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
     * Обновить сущность
     */
    updateContent(forceUpdate = false, props = this.props) {
        if (
            !forceUpdate &&
            (!props.match ||
                !props.match.params ||
                !props.match.params.id ||
                (this.state.item && props.match.params.id === this.state.item.id))
        ) {
            return;
        }
        this.promiseWithLoading(objectLayerActions.getItem(props.match.params.id))
            .then((res) =>
                this.setState({
                    item: res,
                }),
            )
            .catch(() => this.goToState('/admin/dictionary/object-layers'));
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление слоя объекта',
            'Вы действительно хотите удалить этот слой объекта?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(objectLayerActions.removeItem(this.state.item.id)).then(
                    () => {
                        this.goToState('/admin/dictionary/object-layers');
                    },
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
                {objectLayersViewTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminObjectLayersViewPage);
