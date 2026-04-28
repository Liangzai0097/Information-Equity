import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import InfoItem from '../../components/user/InfoItem';
import './settings.scss';

export default function Settings() {
  const handleAccountSecurity = () => {
    Taro.showToast({
      title: '账号安全功能（UI演示）',
      icon: 'none',
    });
  };

  const handlePrivacy = () => {
    Taro.showToast({
      title: '隐私设置功能（UI演示）',
      icon: 'none',
    });
  };

  const handleNotification = () => {
    Taro.showToast({
      title: '通知设置功能（UI演示）',
      icon: 'none',
    });
  };

  const handleAbout = () => {
    Taro.showModal({
      title: '关于我们',
      content: '信息平权平台 v1.0.0\n\n基于真实经验的工科生职业导航系统',
      showCancel: false,
    });
  };

  const handleFeedback = () => {
    Taro.showToast({
      title: '意见反馈功能（UI演示）',
      icon: 'none',
    });
  };

  const handleLogout = () => {
    Taro.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.reLaunch({
            url: '/pages/profile/login',
          });
        }
      },
    });
  };

  return (
    <View className="settings-page">
      <View className="settings-section">
        <View className="settings-card">
          <InfoItem label="账号安全" icon="🔐" showArrow onClick={handleAccountSecurity} />
          <InfoItem label="隐私设置" icon="🛡️" showArrow onClick={handlePrivacy} />
          <InfoItem label="通知设置" icon="🔔" showArrow onClick={handleNotification} />
        </View>
      </View>

      <View className="settings-section">
        <View className="settings-card">
          <InfoItem
            label="清除缓存"
            icon="🗑️"
            showArrow
            onClick={() => {
              Taro.showToast({
                title: '清除成功',
                icon: 'success',
              });
            }}
          />
          <InfoItem label="关于我们" icon="ℹ️" showArrow onClick={handleAbout} />
          <InfoItem label="意见反馈" icon="💬" showArrow onClick={handleFeedback} />
        </View>
      </View>

      <View className="settings-section">
        <View className="logout-button" onClick={handleLogout}>
          退出登录
        </View>
      </View>

      <View className="settings-footer">
        <View className="version">版本 v1.0.0</View>
      </View>
    </View>
  );
}
