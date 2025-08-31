import classnames from 'classnames';
// import { flatMap } from 'lodash';
import React from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';
import { toast } from 'react-toastify';
import { MunicipalArea } from 'source/Admin/models/municipalArea';
import { municipalAreaCreateTemplate } from 'source/Admin/templates/municipalAreas/create';
import { WsReactBaseContainer } from 'ws-react-base-components';
// WsReactBaseService
import { WsReactSpinner } from 'ws-react-spinner';
import { LanguageService } from '../../../Global/services/languageService';
import * as municipalAreaActions from '../../actions/municipalAreaActions';
import * as objectActions from '../../actions/objectActions';
import { AttachmentService } from '../../services/attachmentService';

class AdminMunicipalAreasCreatePage extends WsReactBaseContainer {
    constructor(params) {
        super(params);
        this.input = null;
        this.state = {
            item: new MunicipalArea({ title: '', areaContacts: [] }),
            selectLanguage: null,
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
        let areaContactName = {};
        let areaContactPost = {};
        props.language.languages.forEach((lang) => {
            item.title[lang.value] = '';
            areaContactName[lang.value] = '';
            areaContactPost[lang.value] = '';
        });
        item.areaContacts = [
            {
                id: new Date().valueOf(),
                name: areaContactName,
                phone: '',
                email: '',
                photo: null,
                post: areaContactPost,
            },
        ];
        this.setState({
            item: item,
        });
    }

    addNewAreaContact(props = this.props) {
        let item = this.state.item;

        let areaContactName = {};
        let areaContactPost = {};
        props.language.languages.forEach((lang) => {
            areaContactName[lang.value] = '';
            areaContactPost[lang.value] = '';
        });

        item.areaContacts.push({
            id: new Date().valueOf(),
            name: areaContactName,
            phone: '',
            email: '',
            photo: null,
            post: areaContactPost,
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

    get areaContactsIsValid() {
        const l = this.state.item.areaContacts.length;
        let res = this.state.item.areaContacts.filter((el) =>
            el.name['RUSSIAN'] ||
            el.name['ENGLISH'] ||
            el.post['RUSSIAN'] ||
            el.post['ENGLISH'] ||
            el.phone ||
            el.email
                ? el
                : null,
        );
        return res.length !== l ? false : true;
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

    updateFieldAreaName(value, id, langValue) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.name[langValue] = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaPhoto(value, id) {
        let item = this.state.item;
        item.areaContacts[id].photo = value;
        this.setState({ item: item });
    }

    updateFieldAreaPhone(value, id) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.phone = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaEmail(value, id) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.email = value;
            }
        }
        this.setState({ item: item });
    }

    updateFieldAreaPost(value, id, langValue) {
        let item = this.state.item;
        for (let el of item.areaContacts) {
            if (el.id || el._id === id) {
                el.post[langValue] = value;
            }
        }
        this.setState({ item: item });
    }

    removeAreaContact(id) {
        let item = this.state.item;
        item.areaContacts = item.areaContacts.filter((el) => el.id || el._id !== id);
        this.setState({
            item: item,
        });
    }

    /**
     * Загрузить фотографию
     */
    uploadImage(event, idMunAreaContact) {
        let file = event.target.files && event.target.files[0];
        if (!file) return;
        let reader = new FileReader();
        reader.onload = (e) => {
            let fileInfo = AttachmentService.getFileField(e);
            fileInfo.name = file.name;
            fileInfo.multiPartFile = file;
            const isValid = this.checkLoadedFile(fileInfo);
            if (!isValid) return;
            this.uploadSelectFile(fileInfo, idMunAreaContact);
        };
        reader.readAsDataURL(file);
    }

    /**
     * Проверить загружаемый файл
     */
    checkLoadedFile(loadedFile) {
        const MAX_SIZE_MEGABAIT = 10;
        const MAX_FILES_COUNT = 1;

        if (loadedFile > MAX_FILES_COUNT) {
            toast.error('Максимум 1 файл');
            return false;
        }

        if (loadedFile.size > AttachmentService.BYTE_OF_MEGABAIT * MAX_SIZE_MEGABAIT) {
            toast.error('Размер файла превышает 10 Мб');
            return false;
        }
        if (!loadedFile.icon) {
            toast.error('Можно загрузить файл только с расширением jpg, png, gif');
            return false;
        }
        return true;
    }

    /**
     * Загрузить на бэк выбраный файл
     */
    uploadSelectFile(file, idMunAreaContact) {
        this.promiseWithLoading(objectActions.uploadPhoto(file.multiPartFile)).then((res) => {
            // this.state.item.areaContacts
            let photo = res;
            let item = this.state.item;
            // item.areaContacts[idMunAreaContact].photo = photo;
            // item.areaContacts.forEach((contact) => {
            //     if ((contact.id || contact._id) == idMunAreaContact)
            //         contact.photo = photo
            // })
            let currentContact = item.areaContacts.findIndex(
                (contact) => (contact.id || contact._id) === idMunAreaContact,
            );
            if (currentContact !== -1) {
                item.areaContacts[currentContact].photo = photo;
            }

            this.setState({ item: item });
        });
    }

    removePhoto(idMunArea, idMunAreaContact) {
        //let photo = Array.from(this.state.item.areaContacts[idMunArea].areaContacts[idMunAreaContact].photo);
        //photo = null;
        let item = this.state.item;
        let currentContact = item.areaContacts.findIndex(
            (contact) => (contact.id || contact._id) === idMunAreaContact,
        );
        if (currentContact !== -1) {
            item.areaContacts[currentContact].photo = null;
        }
        this.setState({ item: item });
    }

    /**
     * Действия создания элемента
     */
    async actionCreateItem() {
        let res = await this.promiseWithLoading(
            municipalAreaActions.createItem(this.state.item.convertToDTO()),
        );
        // WsReactBaseService.showToast(toast.success('Муниципальное образование успешно создано'));
        this.goToState('/admin/dictionary/municipal-areas/' + res.id + '/edit');
    }

    render() {
        if (this.reload) {
            this.reload = false;
            return <Redirect to={this.redirect} push={true} />;
        }
        return (
            <div className={classnames('dictionary-list__wrap')}>
                {municipalAreaCreateTemplate(this)}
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

export default connect(mapStateToProps, mapDispatchToProps)(AdminMunicipalAreasCreatePage);
