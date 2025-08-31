import { TCategoryFilters } from '@app-types';

const buildNewQuery = (
  landCategory: string | null,
  params: TCategoryFilters,
): Record<string, unknown> => {
  const categoryIds = Object.keys(params);
  if (!categoryIds.length) return {};

  const $or: Record<string, unknown>[] = [
    { type: { $nin: ['INVESTMENT_OBJECT', 'PROPERTY'] } },
  ];

  categoryIds.forEach((categoryId) => {
    const categoryParams = params[categoryId];

    const tempQuery: Record<string, unknown> = {
      category: categoryId,
      type: { $in: ['INVESTMENT_OBJECT', 'PROPERTY'] },
    };

    if (landCategory) {
      tempQuery.landCategory = landCategory;
    }

    if (
      categoryParams.sumInvests ||
      categoryParams.industry ||
      categoryParams.additionalInvestment
    ) {
      if (categoryParams.industry) {
        tempQuery.industry = {
          $exists: true,
          $eq: categoryParams.industry,
        };
      }

      if (categoryParams.sumInvests) {
        tempQuery.sumInvestments = {
          $exists: true,
          $gte: categoryParams.sumInvests.values[0],
          $lte: categoryParams.sumInvests.values[1],
        };
      }

      if (categoryParams.additionalInvestment) {
        tempQuery.additionalInvestment = {
          $exists: true,
          $gte: categoryParams.additionalInvestment.values[0],
          $lte: categoryParams.additionalInvestment.values[1],
        };
      }
    } else {
      if (
        categoryParams.typeOfOwnership &&
        categoryParams.typeOfOwnership !== 'TYPE_OF_OWNERSHIP'
      ) {
        tempQuery.typeOfOwnership = {
          $exists: true,
          $eq: categoryParams.typeOfOwnership,
        };
      }

      if (categoryParams.type && categoryParams.type !== 'TYPE') {
        tempQuery.typeArea = {
          $exists: true,
          $eq: categoryParams.type,
        };
      }

      if (categoryParams.area) {
        tempQuery.area = {
          $exists: true,
          $gte: categoryParams.area.values[0],
          $lte: categoryParams.area.values[1],
        };
      }

      if (categoryParams.distanceToNN) {
        tempQuery.distanceToNN = {
          $exists: true,
          $gte: categoryParams.distanceToNN.values[0],
          $lte: categoryParams.distanceToNN.values[1],
        };
      }
    }

    $or.push(tempQuery);
  });

  return { $or };
};

export { buildNewQuery };
