import { Route, Routes } from 'react-router-dom';

import MainPage from '../pages/MainPage';
import Test from '../pages/Test';

const Router = () => {
    return (
        <Routes>
            <Route path="/" index element={<MainPage />} />
            <Route path='/test'element={<Test />} />
        </Routes>
    );
};

export default Router;