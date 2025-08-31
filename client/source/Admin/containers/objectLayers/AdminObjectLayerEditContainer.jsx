import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { WsReactBaseContainer } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as objectLayerActions from '../../actions/objectLayerActions';
import { objectLayersEditTemplate } from 'source/Admin/templates/objectLayers/edt';
import { ObjectLayer } from 'source/Admin/models/objectLayer';

class AdminobjectLayersEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new ObjectLayer({ title: {} }),
            selectLanguage: null,
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.updateContent(true);
        this.createAllLanguageFieldInTitle();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.updateContent(true, newProps);
        this.createAllLanguageFieldInTitle();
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
     * Обновляем выбраный язык
     */
    updateSelectLanguage(language) {
        LanguageService.setSelectLanguage(language);
        this.saveSelectLanguageAndUpdate();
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
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageFieldInTitle() {
        if (!item || !this.props.language.languages || !this.props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        this.props.language.languages.forEach((lang) => {
            item.title[lang.value] = item.title[lang.value] ? item.title[lang.value] : '';
        });
        this.setState({
            item: item,
        });
    }

    get itemIsValid() {
        return (
            !!this.props.language.languages &&
            !!this.props.language.languages.length &&
            !!this.state.item.title &&
            !!this.state.item.title[
                this.props.language.languages.filter((el) => !!el.default)[0].value
            ]
        );
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldEditItem(value, field) {
        let item = this.state.item;
        item[field] = value;
        this.setState({ item: item });
    }

    /**
     * Обновим заголовок на выбраном языке
     */
    updateFieldTitle(value, langValue) {
        let item = this.state.item;
        item.title[langValue] = value;
        this.setState({ item: item });
    }

    /**
     * Действия создания элемента
     */
    async actionUpdateItem() {
        let res = await this.promiseWithLoading(
            objectLayerActions.updateItem(this.state.item.convertToDTO()),
        );
        this.goToState('/admin/dictionary/object-layer/' + res.id + '/view');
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
                {objectLayersEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminobjectLayersEditPage);
