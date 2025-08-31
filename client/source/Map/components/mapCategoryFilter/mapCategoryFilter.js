import React from 'react';
import { WsReactBaseComponent } from 'ws-react-base-components';
import { MapCategoryFilterElement } from '../mapCategoryFilterElement/mapCategoryFilterElement';

/**
 * Компонент фильтра по категориям на карте
 */
export class MapCategoryFilter extends WsReactBaseComponent {
    constructor(props) {
        super(props);

        this.state = {
            categories: [],
            selectedItems: [],
            isSelectedCategoryElements: null,
        };
    }

    UNSAFE_componentWillMount() {
        this.setCategoriesToState(this.props.categories);
    }

    UNSAFE_componentWillReceiveProps(newProps) {
        this.setCategoriesToState(this.props.categories, newProps);
        if (this.state.categories.length) {
            this.updateSaveCategories(0, newProps);
        }
    }

    /**
     * Обновляем сохранённые категории
     */
    updateSaveCategories(index = 0) {
        if (
            this.props.saveCategories &&
            this.props.saveCategories.length &&
            (index !== 0 || !this.state.saveCategories)
        ) {
            this.setState(
                {
                    saveCategories: this.props.saveCategories,
                    categories: this.recursiveSelectItem(this.state.categories, {
                        id: this.props.saveCategories[index],
                    }),
                },
                () => {
                    if (index < this.props.saveCategories.length - 1) {
                        this.updateSaveCategories(++index);
                    }
                },
            );
        }
    }

    /**
     * Изменился ли фильтр по всем элементам
     * (выбрать все \ снять выделение со всех)
     */
    get allElementsFilterChanges() {
        if (!this.props.isSelectedCategoryElements || !this.state.isSelectedCategoryElements) {
            return false;
        }
        return (
            this.props.isSelectedCategoryElements.value !==
                this.state.isSelectedCategoryElements.value ||
            this.props.isSelectedCategoryElements.timestamp !==
                this.state.isSelectedCategoryElements.timestamp
        );
    }

    /**
     * Поместить обработанные категории в стейт
     */
    setCategoriesToState(categories, props = this.props) {
        if (this.state.categories.length && !this.allElementsFilterChanges) {
            return;
        }

        let needUpdate = this.allElementsFilterChanges;

        this.setState(
            {
                categories: categories
                    ? categories.map((item) => {
                          let newItem = Object.assign(
                              { ...item },
                              {
                                  isOpen: false,
                                  isSelected: this.allElementsFilterChanges
                                      ? props.isSelectedCategoryElements.value
                                      : props.selectedCheck
                                      ? item.isSelected
                                      : false,
                              },
                          );
                          newItem.child = newItem.child.map((child) =>
                              Object.assign(
                                  { ...child },
                                  {
                                      isSelected: this.allElementsFilterChanges
                                          ? props.isSelectedCategoryElements.value
                                          : props.selectedCheck
                                          ? item.isSelected || child.isSelected
                                          : false,
                                  },
                              ),
                          );
                          return newItem;
                      })
                    : [],
                isSelectedCategoryElements: props.isSelectedCategoryElements,
            },
            () => {
                if (needUpdate) {
                    props.onChangeHandler(this.collectFilterValues());
                }
            },
        );
    }

    /**
     * Свернуть / развернуть категорию
     */
    toggleCategory(category) {
        let categories = [...this.state.categories];
        let targetItem = categories[categories.findIndex((item) => item.id === category.id)];
        targetItem.isOpen = !targetItem.isOpen;
        this.setState({ categories: categories });
    }

    /**
     * Рекурсивно пройтись по деревву и выбрать необходимый элемент
     */
    recursiveSelectItem(categories, item) {
        return categories.map((category) => {
            let newCategory = { ...category };

            newCategory.child = this.recursiveSelectItem(newCategory.child, item);

            if (newCategory.id === item.id) {
                newCategory.isSelected = !newCategory.isSelected;
                if (newCategory.isSelected && newCategory.child.length) {
                    newCategory.isOpen = true;
                }
                newCategory.child = newCategory.child.map((child) =>
                    Object.assign({ ...child }, { isSelected: !item.isSelected }),
                );
            }

            if (newCategory.child.length) {
                newCategory.isSelected = newCategory.child.every((child) => child.isSelected);
            }

            return newCategory;
        });
    }

    /**
     * Рекурсивное переключение состояния элемента (показать / скрыть чайлдов)
     */
    recursiveToggleElement(categories, item) {
        return categories.map((category) => {
            let newCategory = { ...category };
            newCategory.child = this.recursiveToggleElement(newCategory.child, item);

            if (newCategory.id === item.id) {
                newCategory.isOpen = !newCategory.isOpen;
            }

            return newCategory;
        });
    }

    /**
     * Выбрать элемент
     */
    toggleSelectItem(item) {
        this.setState({ categories: this.recursiveSelectItem(this.state.categories, item) }, () =>
            this.props.onChangeHandler(this.collectFilterValues()),
        );
    }

    /**
     * Раскрыть категорию
     */
    toggleOpenItem(item) {
        this.setState({ categories: this.recursiveToggleElement(this.state.categories, item) });
    }

    /**
     * Открыть и выбрать одновременно
     * @param {*} item
     */
    openAndSelect(item) {
        if (!item.child.length) {
            return this.toggleSelectItem(item);
        }
        this.setState(
            { categories: this.recursiveToggleElement(this.state.categories, item) },
            () => this.toggleSelectItem(item),
        );
    }

    /**
     * Получить значения фильтра
     */
    collectFilterValues() {
        let filterValues = [];
        this.state.categories.map((category) => {
            if (category.isSelected && !category.child.length) {
                filterValues.push(category);
                return;
            }
            category.child.map((child) => (child.isSelected ? filterValues.push(child) : null));
        });
        return filterValues;
    }

    render() {
        return (
            <div className='categories-filter'>
                {this.state.categories.map((category) => (
                    <MapCategoryFilterElement
                        key={category.id}
                        category={category}
                        isParent={true}
                        root={category}
                        leftView={this.props.leftView}
                        language={this.props.language}
                        onSelect={this.toggleSelectItem.bind(this)}
                        onOpenAndSelect={this.openAndSelect.bind(this)}
                        onToggle={this.toggleOpenItem.bind(this)}
                    />
                ))}
            </div>
        );
    }
}
