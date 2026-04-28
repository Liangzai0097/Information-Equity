export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/skills/index',
    'pages/skills/detail',
    'pages/experiences/index',
    'pages/experiences/detail',
    'pages/experiences/post',
    'pages/profile/index',
    'pages/profile/edit',
    'pages/profile/login',
    'pages/profile/register',
    'pages/profile/settings',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#1a1a2e',
    navigationBarTitleText: '信息平权平台',
    navigationBarTextStyle: 'white',
    backgroundColor: '#f8f9fa',
    enablePullDownRefresh: true,
  },
  tabBar: {
    color: '#7a7a8c',
    selectedColor: '#00d4aa',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: 'assets/icons/home.png',
        selectedIconPath: 'assets/icons/home-active.png',
      },
      {
        pagePath: 'pages/skills/index',
        text: '技能库',
        iconPath: 'assets/icons/skills.png',
        selectedIconPath: 'assets/icons/skills-active.png',
      },
      {
        pagePath: 'pages/experiences/index',
        text: '经验',
        iconPath: 'assets/icons/experiences.png',
        selectedIconPath: 'assets/icons/experiences-active.png',
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: 'assets/icons/profile.png',
        selectedIconPath: 'assets/icons/profile-active.png',
      },
    ],
  },
  networkTimeout: {
    request: 10000,
    downloadFile: 10000,
  },
  debug: false,
});

function defineAppConfig(config: any) {
  return config;
}
