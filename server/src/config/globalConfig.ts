const nullString: string = '<null>';

export default {
    nullString,
    getItemOrNull: (item: string | undefined): (string | null) => item === undefined || item === nullString ? null : item,
    security: {
        // tokenLife: 3600,
        tokenLife: 3600 * 60 * 60,
        clientId: 'invest-oauth',
        clientSecret: '222!777!',
    },
    trueValue: 'true',
};
