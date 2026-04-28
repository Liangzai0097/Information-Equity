import { View, Input, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import { ROUTES } from '../../../../shared/constants';
import './login.scss';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleWechatLogin = async () => {
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    Taro.showToast({
      title: '微信登录功能（UI演示）',
      icon: 'none',
    });

    setIsLoading(false);

    await new Promise((resolve) => setTimeout(resolve, 500));

    Taro.reLaunch({
      url: ROUTES.PROFILE,
    });
  };

  const handleEmailLogin = async () => {
    if (!email) {
      Taro.showToast({
        title: '请输入邮箱',
        icon: 'none',
      });
      return;
    }

    if (!password) {
      Taro.showToast({
        title: '请输入密码',
        icon: 'none',
      });
      return;
    }

    if (!email.includes('@')) {
      Taro.showToast({
        title: '请输入正确的邮箱格式',
        icon: 'none',
      });
      return;
    }

    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    Taro.showToast({
      title: '登录成功',
      icon: 'success',
    });

    setIsLoading(false);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    Taro.reLaunch({
      url: ROUTES.PROFILE,
    });
  };

  const handleRegister = () => {
    Taro.navigateTo({
      url: `${ROUTES.PROFILE}/register`,
    });
  };

  return (
    <View className="login-page">
      <View className="login-hero">
        <View className="hero-icon">📊</View>
        <View className="hero-title">信息平权平台</View>
        <View className="hero-subtitle">打破信息壁垒，助力职业发展</View>
      </View>

      <View className="login-form">
        <View className="form-section">
          <View className="form-section__title">邮箱登录</View>

          <View className="input-group">
            <View className="input-icon">📧</View>
            <Input
              className="form-input"
              placeholder="请输入邮箱"
              type="text"
              value={email}
              onInput={(e) => setEmail(e.detail.value)}
            />
          </View>

          <View className="input-group">
            <View className="input-icon">🔒</View>
            <Input
              className="form-input"
              placeholder="请输入密码"
              password
              value={password}
              onInput={(e) => setPassword(e.detail.value)}
            />
          </View>

          <Button
            className="login-button"
            loading={isLoading}
            disabled={isLoading}
            onClick={handleEmailLogin}
          >
            登录
          </Button>
        </View>

        <View className="divider">
          <View className="divider__line" />
          <View className="divider__text">或</View>
          <View className="divider__line" />
        </View>

        <View className="wechat-section">
          <Button className="wechat-button" onClick={handleWechatLogin}>
            <View className="wechat-icon">💬</View>
            <View className="wechat-text">微信登录</View>
          </Button>
        </View>

        <View className="register-section">
          <View className="register-text">还没有账号？</View>
          <View className="register-link" onClick={handleRegister}>
            立即注册
          </View>
        </View>
      </View>

      <View className="login-footer">
        <View className="footer-text">登录即表示同意</View>
        <View className="footer-links">
          <View className="footer-link">《用户协议》</View>
          <View className="footer-divider">和</View>
          <View className="footer-link">《隐私政策》</View>
        </View>
      </View>
    </View>
  );
}
