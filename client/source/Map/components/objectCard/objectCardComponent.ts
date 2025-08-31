import { css } from 'glamor';
import { MunicipalArea } from 'source/Admin/models/municipalArea';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { globalConfig } from '../../../config/globalConfig';
import { template } from './templates';

export interface ObjectCardProps {
    language: any;
    searchString: string | null;
    leftView: boolean;
    showFullInfoMarkerMobile: boolean;
    selectedObject: any;
    selectedMunicipalArea: any;
    municipalAreas: MunicipalArea[];
    closeFullInfoMarkerMobile: () => any;
    toggleShowFullInfoMarkerMobile: (flag: boolean) => any;
    categories: any[]; // TODO затипизировать
    share: () => any;
}

export interface ObjectCardState {
    showOwner: boolean;
    showPhone: boolean;
    viewerIsOpen: boolean;
    currImg: number;
    landCategoriesMap: any;
}

export interface ObjectCardInterface {
    state: ObjectCardState;
    props: ObjectCardProps;
    handlerClickShowOwner: () => any;
    handlerClickShowPhone: () => any;
    isAccessProp: (value: any) => boolean;

    getDefaultImageClasses: () => string[];
    getDefaultImage: () => string;

    // @ts-ignore
    getDefaultColor();

    render(): false | JSX.Element;

    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;

    setState(param: any): void;

    widthMD(): boolean;
    onClickPrev(): void;
    onClickNext(): void;
    onClose(): void;
    onViewImage(index: number): void;
    round(number: number, roundValue: number): number;
    localeString(numb: number): string;
    getPhotoComment(photo: string): string;

    onShowFullObjectInfoDialog(): void;

    testRedirect(content: string): boolean;
    parseRedirectLink(content?: string | null): Array<{ title: string; link: string }> | undefined;
}

export class ObjectCard
    extends WsReactBaseComponent<ObjectCardProps, ObjectCardState>
    implements ObjectCardInterface
{
    state: ObjectCardState = {
        showOwner: false,
        showPhone: false,
        viewerIsOpen: false,
        currImg: 0,
        landCategoriesMap: {},
    };

    getDefaultImageClasses = () => {
        const categoryValue = this.props.selectedObject.item.category.type.value;
        let isCategory47 = categoryValue === 'CATEGORY_47';
        let isCategory57_83 = categoryValue === 'CATEGORY_57' || categoryValue === 'CATEGORY_83';

        let classes: string[] = [];
        if (isCategory47) {
            classes.push('category-47');
        }
        if (isCategory57_83) {
            classes.push('category-57-83');
        }
        if (!isCategory47 && !isCategory57_83) {
            classes.push('default-category');
        }
        return classes;
    };
    getDefaultImage = () => {
        const category = this.props.selectedObject.item.category;
        const categoryIcon = category.type.value;
        return `/assets/images/svg/Icon_${categoryIcon}.svg`;
    };

    onClickNext = () => {
        this.setState({ currImg: this.state.currImg + 1 });
    };

    onClickPrev = () => {
        this.setState({ currImg: this.state.currImg - 1 });
    };

    onClose = () => {
        this.setState({ viewerIsOpen: !this.state.viewerIsOpen });
    };

    onShowFullObjectInfoDialog = () => {
        const event = new CustomEvent('show-full-object-info', {});
        document.dispatchEvent(event);
    };

    onViewImage = (index: number) => {
        this.setState({ currImg: index, viewerIsOpen: true });
    };

    getPhotoComment(photo: string) {
        if (!this.props.selectedObject.item.photoComments) {
            return '';
        }

        const comment = this.props.selectedObject.item.photoComments.find(
            (item: { photo: string }) => item.photo === photo,
        );
        return comment ? comment.comment : '';
    }

    isAccessProp(value: any): boolean {
        if (!value) {
            return false;
        }
        if (typeof value !== 'object' || !value) {
            return value !== '0'; // Уже есть !value выше, поэтому null/undefined не дойдут
        }
        return Boolean(
            value.RUSSIAN || value.ENGLISH || value.JAPANESE || value.CHINESE || value.KOREAN,
        );
    }

    round(number: number, roundValue = 3) {
        // @ts-ignore
        return +(Math.round(number + `e+${roundValue}`) + `e-${roundValue}`);
    }

    localeString(numb: number) {
        return numb.toLocaleString('ru-RU', {
            maximumFractionDigits: 3,
            minimumFractionDigits: 0,
        });
    }
    /**
     * Обработчик клика на блоке 'Форма собственности'
     */
    handlerClickShowOwner = () => {
        this.setState({
            showOwner: true,
        });
    };

    /**
     * Обработчик клика на блоке 'Контактное лицо'
     */
    handlerClickShowPhone = () => {
        this.setState({
            showPhone: true,
        });
    };

    componentDidMount() {
        // this.fetch();
    }

    async fetch() {
        // const [landCategories] = await Promise.all([categoriesActions.getAvailableLandCategories()]);
        // let landCategoriesMap = {};
        // for (const landCategory of landCategories) {
        //     landCategoriesMap[landCategory._id] = landCategory.title;
        // }
        // this.setState({ landCategoriesMap });
    }

    getDefaultColor() {
        let category;
        for (let cat of this.props.categories) {
            category = cat.child.find(
                (item: { id: any }) => item.id === this.props.selectedObject.item.category.id,
            );
            if (category) break;
        }
        if (!category) {
            category = this.props.categories.find(
                (item: { id: any }) => item.id === this.props.selectedObject.item.category.id,
            );
        }
        if (category) {
            return css({
                ' .st0-category': {
                    fill: category.color + ' !important;',
                },
            });
        }

        return {};
    }

    parseRedirectLink(content?: string | null) {
        if (typeof content !== 'string') return;
        if (content) content = content.trim();
        const urlRegExp =
            /https?:\/\/(www\.)?[-a-zA-Zа-яА-Я0-9@:%._+~#=]{2,256}\.[a-zа-я]{2,6}\b([-a-zA-Zа-яА-Я0-9@:%_+.~#?&//=]*)/gim;
        const results = content.match(urlRegExp);
        if (!results || results.length === 0) return;
        return results.map((n) => {
            const res = n.endsWith('/') ? n.slice(0, -1) : n;
            return {
                title: res,
                link: res.startsWith('http') ? res : `https://${res}`,
            };
        });
    }

    testRedirect = (content: string) => {
        const urlRegExp = new RegExp(
            '^(https?://(?:www.|(?!www))[a-zA-Zа-яА-Я0-9][a-zA-Zа-яА-Я0-9-]+[a-zA-Zа-яА-Я0-9].[^s]{2,}|www.[a-zA-Zа-яА-Я0-9][a-zA-Zа-яА-Я0-9-]+[a-zA-Zа-яА-Я0-9].[^s]{2,}|https?://(?:www.|(?!www))[a-zA-Zа-яА-Я0-9]+.[^s]{2,}|www.[a-zA-Zа-яА-Я0-9]+.[^s]{2,}|[А-Яа-я]+.(рф|рус))',
            'gm',
        );

        return !!(content && urlRegExp.test(content.trim()));
        // if (content && urlRegExp.test(content.trim())) {
        //     return true;
        //     // e.stopPropagation();
        //     // let link = content;
        //     // if (!link.startsWith('http')) {
        //     //     link = `https://${link}`;
        //     // }
        //     // const a  = document.createElement('a');
        //     // a.href = link;
        //     // a.rel = "noreferrer noopener";
        //     // a.target = "_blank";
        //     // a.click();
        // }
        // return false;
    };

    render(): false | JSX.Element {
        let t = template[globalConfig.templateFolder];
        return t ? t(this) : template.defaultTemplate(this);
    }
}
