import { css, StyleAttribute } from 'glamor';
import BaseTSContainer from '../../../Global/baseTSContainer';
import { categoryFilterNNTemplate } from './categoryFilterNNTemplate';
import { TYPE_OBJECT } from 'source/Map/enums/typeObject';

interface ICategoryFilterNNProps {
    language: any;
    mapObjectsList: any[];
    categories: any[];
    saveCategories: any[];
    isSelectedCategoryElements: any;
    preExpandedCategories: number[];
    categoriesCounts: object;
    subCategoriesFilters: any;
    handlerClickShowAll: () => any;
    handlerClickHideAll: () => any;
    closeCallback: () => any;
    onChangeHandler: (filterValue: any) => any;
    getObjectsList: (params: any) => void;
    resetFilters: () => void;
}

interface StaticGroup {
    id: string;
    href: { RUSSIAN: string; ENGLISH: string; JAPANESE: string; CHINESE: string; KOREAN: string };
    title: { RUSSIAN: string; ENGLISH: string; JAPANESE: string; CHINESE: string; KOREAN: string };
}

interface ICategoryFilterNNState {
    categories: any[];
    saveCategories: any[];
    selectedItems: any[];
    isSelectedCategoryElements: any;
    direction: { [type: string]: number };
    linearCategories: string[];
    staticGroup: StaticGroup[];
    staticTariff: StaticGroup[];
}

export interface ICategoryFilterNN {
    props: ICategoryFilterNNProps;
    state: ICategoryFilterNNState;

    countObjectsToShow(id: string): number;

    toggleSelectItem(item: any): any;

    render(): false | JSX.Element;

    updateState(value: any, field: string, callback?: () => any, timeout?: number): void;

    setState(param: any): void;

    widthMD(): boolean;

    width1024(): boolean;

    width990(): boolean;

    getHeight(): string;

    getCategoryColor(params: { color?: string; type: string; isActive: boolean }): string;

    getIconStyle(params: { color?: string; type: string; isActive: boolean }): StyleAttribute;

    isLayerView(): boolean;
}

export class CategoryFilterNN
    extends BaseTSContainer<ICategoryFilterNNProps, ICategoryFilterNNState>
    implements ICategoryFilterNN
{
    state: ICategoryFilterNNState = {
        categories: [],
        saveCategories: [],
        selectedItems: [],
        isSelectedCategoryElements: null,
        direction: {
            [TYPE_OBJECT.INVESTMENT_OBJECT.value]: 0,
            [TYPE_OBJECT.PROPERTY.value]: 1,
            [TYPE_OBJECT.TASED.value]: 2,
            [TYPE_OBJECT.SEZ.value]: 3,
            [TYPE_OBJECT.ENGINEERING.value]: 4,
            [TYPE_OBJECT.MINERAL.value]: 5,
            [TYPE_OBJECT.BUSINESS_INCUBATORS.value]: 6,
            [TYPE_OBJECT.CLUSTER_DEVELOPMENT.value]: 7,
            [TYPE_OBJECT.TARIFF.value]: 8,
            [TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value]: 9,
            [TYPE_OBJECT.RAILWAY.value]: 10,
            [TYPE_OBJECT.ELECTRICITY_OBJECT.value]: 11,
        },
        linearCategories: [
            TYPE_OBJECT.TRANSPORT_INFRASTRUCRURE.value,
            TYPE_OBJECT.RAILWAY.value,
            TYPE_OBJECT.ELECTRICITY_OBJECT.value,
        ],
        staticGroup: [
            {
                id: '1-support',
                href: {
                    RUSSIAN: 'https://www.nn-invest.ru/support/measures',
                    ENGLISH: 'https://www.nn-invest.ru/en/support/measures',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Реестр мер поддержки',
                    ENGLISH: 'Support measures register',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            {
                id: '2-support',
                href: {
                    RUSSIAN: 'https://www.nn-invest.ru/climate/standart#investrules',
                    ENGLISH: 'https://www.nn-invest.ru/en/climate/standart#investrules',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Свод инвестиционных правил',
                    ENGLISH: 'Set of investment rules',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
        ],
        staticTariff: [
            {
                id: '2-tariff',
                href: {
                    RUSSIAN: 'assets/files/tariff/Электроснабжение.pdf',
                    ENGLISH: 'assets/files/tariff/Электроснабжение.pdf', //TODO сменить язык
                    JAPANESE: 'assets/files/tariff/Электроснабжение.pdf', //TODO сменить язык
                    CHINESE: 'assets/files/tariff/Электроснабжение.pdf', //TODO сменить язык
                    KOREAN: 'assets/files/tariff/Электроснабжение.pdf', //TODO сменить язык
                },
                title: {
                    RUSSIAN: 'Электроснабжение',
                    ENGLISH: 'Electricity tariffs',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            {
                id: '1-tariff',
                href: {
                    RUSSIAN: 'assets/files/tariff/Газоснабжение.pdf',
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Газоснабжение',
                    ENGLISH: 'Gas supply',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            {
                id: '3-tariff',
                href: {
                    RUSSIAN: 'assets/files/tariff/Теплоснабжение.pdf',
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Теплоснабжение',
                    ENGLISH: 'Heat supply',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            {
                id: '4-tariff',
                href: {
                    RUSSIAN: 'assets/files/tariff/Водоснабжение и водоотведение.pdf',
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Водоснабжение и водоотведение',
                    ENGLISH: 'Water supply and sanitation',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
            {
                id: '5-tariff',
                href: {
                    RUSSIAN: 'https://tdb.regportal-tariff.ru/TariffDecisions?reg=RU.2.52',
                    ENGLISH: '',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
                title: {
                    RUSSIAN: 'Калькулятор тарифов',
                    ENGLISH: 'Tariff calculator',
                    JAPANESE: '',
                    CHINESE: '',
                    KOREAN: '',
                },
            },
        ],
    };

    // showAllCategoriesEventHandler() {
    //     this.setCategoriesToState(this.props.categories, this.props);
    //     if (this.state.categories.length) {
    //         const categories = this.recursiveChangeCountsCategories(this.state.categories, this.props.categoriesCounts, []);

    //         this.setState({ categories: categories });
    //         this.forceUpdate();
    //         this.updateSaveCategories(0, this.props);
    //     }
    // }

    toggleSelectedItemOutsideEventHandler = (e: CustomEvent) => {
        this.toggleSelectItem(e.detail);
    };

    // Устарело
    UNSAFE_componentWillMount() {
        this.setCategoriesToState(this.props.categories);
        // this.props.onChangeHandler(this.collectFilterValues());
        document.addEventListener(
            'toggle-filter-category-outside',
            this.toggleSelectedItemOutsideEventHandler,
            false,
        );
    }

    componentDidMount() {
        this.setCategoriesToState(this.props.categories);
        document.addEventListener(
            'toggle-filter-category-outside',
            this.toggleSelectedItemOutsideEventHandler,
            false,
        );
    }

    componentWillUnmount() {
        // if (this.showAllCategoriesEventHandler) {
        //     document.removeEventListener("show-all-categories", this.showAllCategoriesEventHandler);
        // }
        if (this.toggleSelectedItemOutsideEventHandler) {
            document.removeEventListener(
                'toggle-filter-category-outside',
                this.toggleSelectedItemOutsideEventHandler,
            );
        }
    }

    UNSAFE_componentWillReceiveProps(newProps: ICategoryFilterNNProps) {
        if (
            this.props.categories !== newProps.categories ||
            this.props.categoriesCounts !== newProps.categoriesCounts
        ) {
            const newCategories = this.setCategoriesToState(newProps.categories, newProps);
            if (this.state.categories.length) {
                const categories = this.recursiveChangeCountsCategories(
                    newCategories || this.state.categories,
                    newProps.categoriesCounts,
                    this.props.categoriesCounts,
                );
                this.setState({ categories });
                // this.forceUpdate();
                this.updateSaveCategories(0, newProps);
            }
        }
    }

    /**
     * Обновляем сохранённые категории
     */
    updateSaveCategories(index: number = 0, props: ICategoryFilterNNProps = this.props) {
        if (
            props.saveCategories &&
            props.saveCategories.length &&
            (index !== 0 || !this.state.saveCategories)
        ) {
            this.setState(
                {
                    saveCategories: props.saveCategories,
                    categories: this.recursiveSelectItem(this.state.categories, {
                        id: this.props.saveCategories[index],
                    }),
                },
                () => {
                    if (index < props.saveCategories.length - 1) {
                        this.updateSaveCategories(index);
                    }
                },
            );
        }
    }

    countObjectsToShow(id: string): number {
        let sum: number = 0;
        this.state.categories.forEach((category: any) => {
            if (category.id === id) {
                category.child.forEach((item: any) => {
                    if (item.isSelected) {
                        sum += item.objectsCount;
                    }
                });
            }
        });
        return sum;
    }

    isLayerView = () => {
        return (
            this.props.subCategoriesFilters.layer &&
            this.props.subCategoriesFilters.layer.length > 0
        );
    };

    isMobile = () => {
        return window.screen.width <= 990;
    };

    getHeight = () => {
        const header = document.getElementById('header');
        const search = document.getElementById('search');
        const visible = document.getElementById('visible');
        const headerHeight = header ? header.offsetHeight : 0;
        const searchHeight = search ? search.offsetHeight : 0;
        const visibleHeight = visible ? visible.offsetHeight : 0;
        const offset = !this.isMobile() ? 45 : 130;

        return window.innerHeight - headerHeight - searchHeight - visibleHeight - offset + 'px';
    };

    getCategoryColor = ({
        isActive,
        type,
        color,
    }: {
        isActive: boolean;
        type: string;
        color?: string;
    }) => {
        const defaultColor = '#80c1ee';
        const defaultCategory47Color = '#9ee1a3';
        const defaultCategory57Color = '#2C80E2';
        const defaultCategory59Color = '#73CB1B';
        const defaultCategory83Color = '#98541A';

        const defaultNotSelectedCategoryColor = '#71bbe9';
        const defaultNotSelectedNeutralColor = 'rgba(255, 255, 255, 0.56)';

        if (!color) {
            if (isActive) {
                if (type === 'CATEGORY_47') {
                    return defaultCategory47Color;
                }
                if (type === 'CATEGORY_57') {
                    return defaultCategory57Color;
                }
                if (type === 'CATEGORY_59') {
                    return defaultCategory59Color;
                }
                if (type === 'CATEGORY_83') {
                    return defaultCategory83Color;
                }
                return defaultColor;
            } else {
                return type === 'CATEGORY_47' || type === 'CATEGORY_57' || type === 'CATEGORY_83'
                    ? defaultNotSelectedNeutralColor
                    : defaultNotSelectedCategoryColor;
            }
        }

        return isActive ? color : defaultNotSelectedNeutralColor;
    };

    getIconStyle = ({
        isActive,
        type,
        color,
    }: {
        isActive: boolean;
        type: string;
        color?: string;
    }) => {
        const iconColor = this.getCategoryColor({ isActive, type, color });
        return css({
            ' .st0-category': {
                fill: iconColor + ' !important',
            },
        });
    };

    /**
     * Изменился ли фильтр по всем элементам
     * (выбрать все \ снять выделение со всех)
     */
    allElementsFilterChanges(props: ICategoryFilterNNProps = this.props): boolean {
        if (!props.isSelectedCategoryElements || !this.state.isSelectedCategoryElements) {
            return false;
        }
        return (
            props.isSelectedCategoryElements.value !==
                this.state.isSelectedCategoryElements.value ||
            props.isSelectedCategoryElements.timestamp !==
                this.state.isSelectedCategoryElements.timestamp
        );
    }

    /**
     * Поместить обработанные категории в стейт
     */
    setCategoriesToState(categories: any[], props = this.props) {
        if (this.state.categories.length && !this.allElementsFilterChanges(props)) {
            return;
        }

        let needUpdate = this.allElementsFilterChanges(props);
        const newCategories = categories
            ? categories.map((item: any) => {
                  let newItem = Object.assign(
                      { ...item },
                      {
                          isOpen: false,
                          isSelected: needUpdate
                              ? item.objectsCount === 0
                                  ? false
                                  : props.isSelectedCategoryElements.value
                              : item.isSelected,
                      },
                  );

                  newItem.child = newItem.child.map((child: any) =>
                      Object.assign(
                          { ...child },
                          {
                              isSelected: needUpdate
                                  ? child.objectsCount === 0
                                      ? false
                                      : props.isSelectedCategoryElements.value
                                  : child.isSelected, // мб тут
                          },
                      ),
                  );
                  return newItem;
              })
            : [];

        this.setState(
            {
                categories: newCategories,
                isSelectedCategoryElements: props.isSelectedCategoryElements,
            },
            () => {
                if (needUpdate) {
                    props.onChangeHandler(this.collectFilterValues());
                }
            },
        );
        return newCategories;
    }

    recursiveChangeCountsCategories(
        categories: any[],
        countByCategories: any,
        prevCountByCategories: any,
    ) {
        let newCategories: any[] = [];

        categories.forEach((category) => {
            let newCategory = Object.assign({}, category);
            newCategory.objectsCount =
                countByCategories[newCategory.id] !== undefined
                    ? countByCategories[newCategory.id]
                    : newCategory.objectsCount;
            newCategory.child = this.recursiveChangeCountsCategories(
                newCategory.child,
                countByCategories,
                prevCountByCategories,
            );
            const prevCount = prevCountByCategories && prevCountByCategories[newCategory.id];
            if (prevCount === 0 && newCategory.objectsCount > 0) {
                newCategory.isSelected = true;
            }
            if ((prevCount > 0 || prevCount === undefined) && newCategory.objectsCount === 0) {
                newCategory.isSelected = false;
            }
            if (newCategory.objectsCount === 0) {
                newCategory.isSelected = false;
            }
            if (newCategory.child.length) {
                newCategory.isSelected = newCategory.child.some((child: any) => child.isSelected);
            }
            newCategories.push(newCategory);
        });
        return newCategories;
    }

    /**
     * Рекурсивно пройтись по деревву и выбрать необходимый элемент
     */
    recursiveSelectItem(categories: any[], item: any) {
        return categories.map((category: any) => {
            let newCategory = { ...category };

            newCategory.child = this.recursiveSelectItem(newCategory.child, item);

            if (newCategory.id === item.id) {
                newCategory.isSelected = !newCategory.isSelected;
                if (newCategory.isSelected && newCategory.child.length) {
                    newCategory.isOpen = true;
                }
                newCategory.child = newCategory.child.map((child: any) =>
                    Object.assign(
                        { ...child },
                        { isSelected: child.objectsCount ? !item.isSelected : child.isSelected },
                    ),
                );
            }

            if (newCategory.child.length) {
                newCategory.isSelected = newCategory.child.some((child: any) => child.isSelected);
            }

            return newCategory;
        });
    }

    showAllCategories(categories: any[]) {
        return categories.map((category: any) => {
            let newCategory = { ...category };
            newCategory.isSelected = true;
            newCategory.child = this.showAllCategories(newCategory.child);

            if (newCategory.child.length) {
                newCategory.isSelected = newCategory.child.every((child: any) => child.isSelected);
            }

            return newCategory;
        });
    }

    /**
     * Получить значения фильтра
     */
    collectFilterValues() {
        let filterValues: any[] = [];
        this.state.categories.map((category: any) => {
            if (category.isSelected) {
                filterValues.push(category);
            }
            category.child.map((child: any) =>
                child.isSelected ? filterValues.push(child) : null,
            );
        });
        return filterValues;
    }

    /**
     * Выбрать элемент
     * TODO сделать нормальную типизацию через категорию
     */
    toggleSelectItem(item: any) {
        const toggledItem = this.state.categories.reduce((acc, n) => {
            if (n.id === item.id) {
                acc = n;
                return acc;
            }
            const childFind = n.child.find((m: any) => m.id === item.id);
            if (childFind) {
                acc = childFind;
                return acc;
            }
            return acc;
        }, item);
        this.setState(
            { categories: this.recursiveSelectItem(this.state.categories, toggledItem) },
            () => {
                // this.props.onChangeHandler(this.collectFilterValues());
                const event = new CustomEvent('toggle-selected-object-in-category', {
                    detail: {
                        items: this.state.categories,
                        item: toggledItem,
                    },
                });
                document.dispatchEvent(event);
            },
        );
    }

    render(): false | JSX.Element {
        return categoryFilterNNTemplate(this);
    }
}

export default CategoryFilterNN;
