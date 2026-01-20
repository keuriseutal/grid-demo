import {Navigate, Route, Routes} from 'react-router-dom';

import {NotFoundPage, Home} from 'components/pages';
import {PagePaths} from './PagePaths';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate replace to={PagePaths.Home} />} />
      <Route path={PagePaths.Home} element={<Home />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
};
