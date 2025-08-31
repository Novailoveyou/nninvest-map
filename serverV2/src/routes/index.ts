import { Express } from 'express';
import { errors } from 'celebrate';
import { errorHandlerMiddleware, notFound } from '@middleware';
import { authRoute } from '@routes/authRoutes';
import { userRoute } from '@routes/userRoutes';
import { roleGroupRoute } from '@routes/roleGroup';
import { ownershipRoute } from '@routes/ownership';
import { objectLayerRoute } from '@routes/objectLayer';
import { municipalAreaRoute } from '@routes/municipalArea';
import { sharedMapRoute } from '@routes/sharedMap';
import { layersRoute } from '@routes/layersRoutes';
import { languageRoute } from '@routes/language';
import { landTenuresRoute } from '@routes/landTenures';
import { landCategoriesRoute } from '@routes/landCategories';
import { industryRoute } from '@routes/industry';
import { categoryRoute } from '@routes/category';
import { objectRoute } from '@routes/objectsRoutes';

const Routes = (app: Express) => {
  app.use(`/api/auth-service`, authRoute);
  app.use(`/api/user-service`, userRoute);
  app.use(`/api/role-group-service`, roleGroupRoute);
  app.use(`/api/type-of-ownerships-service`, ownershipRoute);
  app.use(`/api/municipal-area-service`, municipalAreaRoute);
  app.use(`/api/map-service`, sharedMapRoute);
  app.use(`/api/layers-service`, layersRoute);
  app.use(`/api/language-service`, languageRoute);
  app.use(`/api/land-tenures-service`, landTenuresRoute);
  app.use(`/api/industries-service`, industryRoute);
  app.use(`/api/category-service`, categoryRoute);
  app.use(`/api/object-layer-service`, objectLayerRoute);
  app.use(`/api/land-categories-service`, landCategoriesRoute);
  app.use('/api/objects-service', objectRoute);

  // app.use(logError); TODO доделать нормальный логгер
  app.use('/api', notFound);
  app.use(errors());
  app.use(errorHandlerMiddleware);
};

export default Routes;
