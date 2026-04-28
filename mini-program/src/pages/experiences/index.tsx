import { View, Text } from '@tarojs/components';
import Taro, { useReachBottom, usePullDownRefresh } from '@tarojs/taro';
import { useState, useCallback } from 'react';
import ExperienceCard from '../../components/experiences/ExperienceCard';
import { mockExperiences, type MockExperience } from '../../utils/mockExperiences';
import { EXPERIENCE_TYPES } from '../../utils/constants';
import './index.scss';

const typeTabs = [
  { id: 'all', name: '全部' },
  { id: 'internship', name: '实习经历' },
  { id: 'job', name: '工作经历' },
  { id: 'interview', name: '面试经验' },
  { id: 'study', name: '学习经验' },
];

export default function ExperiencesIndex() {
  const [activeType, setActiveType] = useState('all');
  const [experiences, setExperiences] = useState<MockExperience[]>(mockExperiences);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const filteredExperiences =
    activeType === 'all' ? experiences : experiences.filter((exp) => exp.type === activeType);

  const handleExperienceClick = (experienceId: string) => {
    Taro.navigateTo({
      url: `/pages/experiences/detail?id=${experienceId}`,
    });
  };

  const handlePostClick = () => {
    Taro.navigateTo({
      url: '/pages/experiences/post',
    });
  };

  usePullDownRefresh(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setExperiences([...mockExperiences]);
      setIsRefreshing(false);
      Taro.stopPullDownRefresh();
      Taro.showToast({
        title: '刷新成功',
        icon: 'success',
        duration: 1500,
      });
    }, 1000);
  });

  useReachBottom(() => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      Taro.showToast({
        title: '没有更多了',
        icon: 'none',
        duration: 1500,
      });
      setIsLoadingMore(false);
    }, 500);
  });

  return (
    <View className="experiences-page">
      <View className="header-section">
        <View className="header-title">
          <Text className="title-text">经验分享</Text>
          <Text className="title-desc">过来人的真实经验</Text>
        </View>
      </View>

      <View className="filter-section">
        <View className="type-tabs">
          {typeTabs.map((tab) => (
            <View
              key={tab.id}
              className={`type-tab ${activeType === tab.id ? 'type-tab--active' : ''}`}
              onClick={() => setActiveType(tab.id)}
            >
              <Text className="tab-text">{tab.name}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="experiences-list">
        {filteredExperiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            onClick={() => handleExperienceClick(experience.id)}
          />
        ))}

        {filteredExperiences.length === 0 && (
          <View className="empty-state">
            <Text className="empty-icon">📭</Text>
            <Text className="empty-text">暂无相关经验分享</Text>
          </View>
        )}

        {isLoadingMore && filteredExperiences.length > 0 && (
          <View className="loading-more">
            <Text className="loading-text">加载中...</Text>
          </View>
        )}
      </View>

      <View className="fab-button" onClick={handlePostClick}>
        <Text className="fab-icon">✏️</Text>
      </View>
    </View>
  );
}
