import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { checkAuthStatus } from './store/userSlice';
import Taro from '@tarojs/taro';
import './app.scss';

function App({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      await store.dispatch(checkAuthStatus());
      const updateManager = Taro.getUpdateManager();
      
      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          Taro.showLoading({ title: '更新中...' });
        }
      });

      updateManager.onUpdateReady(() => {
        Taro.hideLoading();
        Taro.showModal({
          title: '更新提示',
          content: '新版本已经准备好,是否重启应用?',
          success: (res) => {
            if (res.confirm) {
              updateManager.applyUpdate();
            }
          }
        });
      });

      updateManager.onUpdateFailed(() => {
        Taro.hideLoading();
        Taro.showToast({
          title: '更新失败，请重试',
          icon: 'none'
        });
      });

    } catch (error) {
      console.error('App initialization failed:', error);
    }
  };

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}

export default App;
