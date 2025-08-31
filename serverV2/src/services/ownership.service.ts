import { ILanguageEntity, ITypeOfOwnershipDocument } from '@app-types';
import { TypeOfOwnershipModel } from '@models';
import { ApiError } from '@utils';
import { HTTP_STATUS } from '@constants';

const getAvailableOwnership = async (): Promise<ITypeOfOwnershipDocument[]> => {
  const layers = await TypeOfOwnershipModel.find({}).lean();
  if (!layers.length) {
    throw new ApiError(
      HTTP_STATUS.INTERNAL_SERVER_ERROR,
      'Формы собственности не обнаружены!',
    );
  }
  return layers;
};

const getOwnershipList = async (
  filter: string,
): Promise<{
  items: Partial<ITypeOfOwnershipDocument>[];
  totalCount: number;
}> => {
  const params: Record<string, unknown> = {};

  if (filter) {
    params.title = { $regex: filter, $options: 'i' };
  }

  let items: ITypeOfOwnershipDocument[] = [];
  let totalCount = 0;
  [items, totalCount] = await Promise.all([
    TypeOfOwnershipModel.find(params).sort({ title: 1 }).lean(),
    TypeOfOwnershipModel.countDocuments(params),
  ]);

  return {
    items,
    totalCount,
  };
};

const getByIdOwnership = async (
  id: string,
): Promise<ITypeOfOwnershipDocument> => {
  const ownership = await TypeOfOwnershipModel.findOne({ _id: id })
    .select('-__v')
    .lean();

  if (!ownership) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Форма собственности с id ${id} не найдена`,
    );
  }

  return ownership;
};
const createOwnership = async (
  title: ILanguageEntity,
): Promise<ITypeOfOwnershipDocument> => {
  const newOwnership = new TypeOfOwnershipModel({ title });
  await newOwnership.save();
  return newOwnership;
};

const updateOwnership = async (
  id: string,
  title: ILanguageEntity,
): Promise<ITypeOfOwnershipDocument> => {
  const ownership = await TypeOfOwnershipModel.findById(id);

  if (!ownership) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Форма собственности с id ${id} не найдена`,
    );
  }

  ownership.title = title;
  await ownership.save();
  return ownership;
};

const removeOwnership = async (id: string): Promise<void> => {
  const exists = await TypeOfOwnershipModel.findById(id);

  if (!exists) {
    throw new ApiError(
      HTTP_STATUS.NOT_FOUND,
      `Форма собственности с id ${id} не найдена`,
    );
  }

  await TypeOfOwnershipModel.findByIdAndDelete(id);
};

export {
  getAvailableOwnership,
  getOwnershipList,
  getByIdOwnership,
  createOwnership,
  updateOwnership,
  removeOwnership,
};
