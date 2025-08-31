export interface ITemplateConfig<T, R = JSX.Element> {
    [x: string]: ((context: T) => R) | null | undefined;

    defaultTemplate: (context: T) => R;
    khv?: ((context: T) => R) | null;
    nn?: ((context: T) => R) | null;
}
