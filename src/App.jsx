import { RouterProvider } from 'react-router-dom';
import router from './router';  // 导入你的路由配置

function App() {
  return <RouterProvider router={router} />;
}

export default App;
