import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { WsReactBaseContainer, WsReactBaseService } from 'ws-react-base-components';
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as landCategoriesActions from '../../actions/landCategoriesActions';
import { landCategoryEditTemplate } from 'source/Admin/templates/landCategories/edit';
import { LandCategory } from 'source/Admin/models/landCategory';

class AdminLandCategoryEditPage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new LandCategory({ title: {} }),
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
        this.promiseWithLoading(landCategoriesActions.getItem(props.match.params.id))
            .then((res) =>
                this.setState({
                    item: new LandCategory(res),
                }),
            )
            .catch(() => this.goToState('/admin/dictionary/land-categories'));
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
    updateFieldTitle(value, langValue) {
        let item = this.state.item;
        item.title[langValue] = value;
        this.setState({ item: item });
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

    /**
     * Действия создания элемента
     */
    async actionUpdateItem() {
        let res = await this.promiseWithLoading(
            landCategoriesActions.updateItem(this.state.item.convertToDTO()),
        );
        // WsReactBaseService.showToast(toast.success('Категория земель успешно обновлена'));
        this.goToState('/admin/dictionary/' + res.id + '/view-land-category');
    }

    /**
     * Просим удалить элемент
     */
    openRemoveItem() {
        this.showConfirmModal(
            'Удаление категории земель',
            'Вы действительно хотите удалить эту категорию земель?',
            'Удалить',
            'Отмена',
            () => {
                this.promiseWithLoading(landCategoriesActions.removeItem(this.state.item.id)).then(
                    () => {
                        WsReactBaseService.showToast(
                            toast.success('Категория земель успешно удалена'),
                        );
                        this.goToState('/admin/dictionary/land-categories');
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
                {landCategoryEditTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminLandCategoryEditPage);
