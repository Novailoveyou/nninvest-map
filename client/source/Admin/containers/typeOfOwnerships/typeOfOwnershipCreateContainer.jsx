import classnames from 'classnames';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
// import { toast } from "react-toastify";
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
// import * as typeOfOwnershipsActions from "../../actions/typeOfOwnershipsActions";
import { typeOfOwnershipCreateTemplate } from 'source/Admin/templates/typeOfOwnership/create';
import { TypeOfOwnership } from 'source/Admin/models/typeOfOwnership';
import { LanguageService } from '../../../Global/services/languageService';
class AdminLandTenureCreatePage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.state = {
            item: new TypeOfOwnership({ title: {} }),
        };
    }

    componentDidMount() {
        super.componentDidMount();
        this.createAllLanguageFieldInTitle();
        this.saveSelectLanguageAndUpdate();
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.createAllLanguageFieldInTitle(newProps);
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
     * Создаём поля для каждого существующего языка
     */
    createAllLanguageFieldInTitle(props = this.props) {
        if (!props.language.languages || !props.language.languages.length) {
            return;
        }
        let item = this.state.item;
        item.title = {};
        props.language.languages.forEach((lang) => {
            item.title[lang.value] = '';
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
    async actionCreateItem() {
        // let res = await this.promiseWithLoading(typeOfOwnershipsActions.createItem(this.state.item.convertToDTO()));
        // WsReactBaseService.showToast(toast.success('Вид права владения землей успешно создан'));
        this.goToState('/admin/dictionary/type-of-ownerships');
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {typeOfOwnershipCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminLandTenureCreatePage);
